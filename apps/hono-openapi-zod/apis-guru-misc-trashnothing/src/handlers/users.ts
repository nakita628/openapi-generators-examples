import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AlertSchema,
  CurrentUserSchema,
  FeedbackSchema,
  GroupSchema,
  GroupNoticeSchema,
  PhotoResultSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/me',
    describeRoute({
      operationId: 'get_current_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CurrentUserSchema) } },
          description: 'User data',
        },
        '404': { description: 'User not found.' },
      },
      summary: 'Retrieve current user',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me',
    describeRoute({
      description:
        'Update the current user.  All fields are optional so requests can update just one or multiple user properties at a time.\n',
      operationId: 'update_current_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CurrentUserSchema) } },
          description: 'The updated user data.',
        },
        '400': { description: 'Invalid parameter.' },
      },
      summary: 'Update current user',
      tags: ['users'],
    }),
    validator(
      'form',
      z.object({
        about_me: z
          .string()
          .max(4096)
          .meta({
            description:
              'A short bio a user has written about themselves to help other members get to know them better.',
          })
          .exactOptional(),
        digest_photos: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Whether or not to include photos in the digest emails. Set to 1 to enable photos and 0 to disable photos.\n',
          })
          .exactOptional(),
        email_message_delay: z
          .string()
          .meta({
            description:
              "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
          })
          .exactOptional(),
        email_newsletters: z
          .string()
          .meta({
            description:
              'If set to 1, the user will receive occasional email newsletters from trash nothing.  To disable, set to 0.',
          })
          .exactOptional(),
        email_post_reminders: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'If set to 1, the user will receive emails to remind them to handle their old posts.  To disable, set to 0.',
          })
          .exactOptional(),
        email_posts_frequency: z
          .string()
          .meta({
            description:
              'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> To turn off new post email notifications, set this to an empty string.\n',
          })
          .exactOptional(),
        email_search_alerts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'If set to 1, the user will receive emails when new posts that match one of their search alerts.  To disable, set to 0.',
          })
          .exactOptional(),
        firstname: z
          .string()
          .max(64)
          .meta({ description: 'The first name of the user.' })
          .exactOptional(),
        last_listings_view: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC date and time when the user last viewed the newest posts on the All Posts page.',
          })
          .exactOptional(),
        lastname: z
          .string()
          .max(64)
          .meta({ description: 'The last name of the user.' })
          .exactOptional(),
        notify_about_reposts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'If set to 1, the user will be notified about reposts. This affects digests and search alerts. If set to 0, the user will not be notified about reposts. <br /><br /> This does not affect the posts that are returned by the /posts endpoint which has an include_reposts option for this purpose. <br /><br /> See the repost_count field of post objects for details about how reposts are identified.\n',
          })
          .exactOptional(),
        old_password: z
          .string()
          .meta({
            description:
              'The users current password.  This is required when the user is changing their password.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              "A new password for the users' account.  When setting a new password, the old_password parameter must be passed and set to the users' current password. <br /><br /> NOTE: The password and old_password properties can NOT be used when the user property has_password is false.  Instead, use the password reset endpoint to have a new password emailed to the user.\n",
          })
          .exactOptional(),
        profile_image_source: z
          .string()
          .meta({
            description:
              "The source of the users' profile image. The values this can be set to change dynamically based on the users' account. To get the values that can be used, use the source properties returned by the profile images endpoint.\n",
          })
          .exactOptional(),
        public_name: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "Whether or not the users' first and last name will be visible to other users. Set to 1 to enable and 0 to disable.\n",
          })
          .exactOptional(),
        public_post_sources: z
          .string()
          .meta({
            description:
              "A comma separated list of the sources to show public posts from. Currently only 'trashnothing' is supported.\nIf not passed, all sources will be enabled.\nIf set to an empty string, no sources will be enabled which effectively disables public posts for the user so that the user will only see posts from the groups they are a member of.  Setting to an empty string is only allowed if the user is a member of one or more groups.\n",
          })
          .exactOptional(),
        show_all_group_posts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "Set to 1 to show all group posts on the main posts page and in the digests.  Set to 0 to only show group posts in the area defined by the users' location.  Can only be set to 0 if the users' location is already set.\n",
          })
          .exactOptional(),
        special_notices: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email. Set to 1 to enable and 0 to disable.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/alerts',
    describeRoute({
      operationId: 'get_alerts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AlertSchema)) } },
          description: 'The users alerts.',
        },
      },
      summary: "List current users' email alerts",
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/alerts',
    describeRoute({
      operationId: 'create_alert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AlertSchema) } },
          description: 'The new alert.',
        },
        '400': {
          description: 'Missing or invalid parameters or maximum number of alerts reached.',
        },
      },
      summary: 'Create an email alert',
      tags: ['users'],
    }),
    validator(
      'form',
      z.object({
        search: z
          .string()
          .meta({
            description:
              'When a post matches this search query, an email alert will be sent.  Must have a length >= 2 and < 255 characters.',
          }),
        types: z
          .string()
          .meta({
            description:
              'A comma separated list of the post types that the alert should match against. The available post types are: offer, wanted\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/alerts/:alert_id',
    describeRoute({
      operationId: 'delete_alert',
      responses: {
        '200': { description: 'Alert deleted.' },
        '403': { description: "The user doesn't have permission to access the alert." },
        '404': { description: 'Alert not found.' },
      },
      summary: 'Delete an email alert',
      tags: ['users'],
    }),
    validator('param', z.object({ alert_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/email',
    describeRoute({
      description:
        "Change the users' current email address.  A verification link will be emailed to the new email address to verify that the email account belongs to the user.  The email change will not take effect until the user clicks the link in the verification email.\n",
      operationId: 'change_email',
      responses: {
        '200': { description: 'A verification email was sent to the new email address.' },
        '400': { description: 'Invalid email address.' },
      },
      summary: 'Change email address',
      tags: ['users'],
    }),
    validator(
      'form',
      z.object({ address: z.string().meta({ description: 'The new email address.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/email/not-bouncing',
    describeRoute({
      description:
        "Resets an email address bouncing state to false.  The users' email address may be automatically marked as bouncing again if further emails sent to it are bounced.\n",
      operationId: 'set_email_not_bouncing',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CurrentUserSchema) } },
          description: 'The updated user.',
        },
        '400': { description: 'Email not yet verified.' },
      },
      summary: "Set users' email address as not bouncing",
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/groups',
    describeRoute({
      operationId: 'get_current_user_groups',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GroupSchema)) } },
          description: 'The users groups.',
        },
        '400': { description: 'Invalid membership parameter.' },
      },
      summary: "List current users' groups",
      tags: ['users'],
    }),
    validator('query', z.object({ membership: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/location',
    describeRoute({
      description:
        "Update the current users' location. The location is used to determine which posts are shown to the user (both public posts and group posts).\n",
      operationId: 'update_location',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CurrentUserSchema) } },
          description: 'The user with the updated location.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Update location',
      tags: ['users'],
    }),
    validator(
      'form',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        name: z
          .string()
          .meta({
            description:
              'A name that describes the location specified by the given latitude and longitude (must be <= 128 characters).',
          }),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(257500),
          )
          .meta({
            description:
              'A radius in meters that defines a circle around the point specified by latitude and longitude. Only posts within the area specified by this circle will be shown.\nIf set to 0, effectively disables public posts for the user.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/notices',
    describeRoute({
      operationId: 'get_user_group_notices',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GroupNoticeSchema)) } },
          description: 'The users group notices.',
        },
        '400': { description: 'Invalid group IDs.' },
      },
      summary: "List current users' group notices",
      tags: ['users'],
    }),
    validator('query', z.object({ group_ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/post-locations',
    describeRoute({
      description: 'Only the most recent 3 post locations are returned.',
      operationId: 'get_post_locations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    latitude: z.number().exactOptional(),
                    longitude: z.number().exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'The location name used when submitting new posts.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: "The current users' post locations.",
        },
      },
      summary: "List current users' post locations",
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/post-locations',
    describeRoute({
      description:
        'Creates or updates a post location for the current user. Updates will happen when the name of the post location matches a previous post location.\n',
      operationId: 'save_post_location',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    latitude: z.number().exactOptional(),
                    longitude: z.number().exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'The location name used when submitting new posts.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: "The current users' post locations.",
        },
      },
      summary: 'Save a post location for the current user',
      tags: ['users'],
    }),
    validator(
      'form',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        name: z
          .string()
          .meta({
            description:
              'A name that describes the location specified by the given latitude and longitude (must be >= 2 characters and <= 30 characters).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/posts',
    describeRoute({
      description:
        'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
      operationId: 'get_current_user_posts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  end_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the last post being returned (an integer between start_index and num_posts).',
                    })
                    .exactOptional(),
                  group_ids: z
                    .array(z.string())
                    .meta({
                      description:
                        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
                    })
                    .exactOptional(),
                  last_listings_view: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
                    })
                    .exactOptional(),
                  num_pages: z
                    .int()
                    .meta({ description: 'The total number of pages available.' })
                    .exactOptional(),
                  num_posts: z
                    .int()
                    .meta({ description: 'The total number of posts available.' })
                    .exactOptional(),
                  page: z
                    .int()
                    .meta({ description: 'The page number of the posts being returned.' })
                    .exactOptional(),
                  per_page: z
                    .int()
                    .meta({ description: 'The number of posts being returned per page.' })
                    .exactOptional(),
                  posts: z.array(PostSchema).exactOptional(),
                  start_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the first post being returned (an integer between 1 and num_posts).',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'The posts and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: "List current users' posts",
      tags: ['users'],
    }),
    validator(
      'query',
      z.object({
        sort_by: z.string().default('date').exactOptional(),
        types: z.string(),
        sources: z.string(),
        group_ids: z
          .string()
          .default('The group IDs of every group the current user is a member of.')
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(257500),
          )
          .exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
        user_state: z.string().default('').exactOptional(),
        include_reposts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/posts/search',
    describeRoute({
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
      operationId: 'search_current_user_posts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  end_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the last post being returned (an integer between start_index and num_posts).',
                    })
                    .exactOptional(),
                  group_ids: z
                    .array(z.string())
                    .meta({
                      description:
                        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
                    })
                    .exactOptional(),
                  num_pages: z
                    .int()
                    .meta({ description: 'The total number of pages available.' })
                    .exactOptional(),
                  num_posts: z
                    .int()
                    .meta({ description: 'The total number of posts available.' })
                    .exactOptional(),
                  page: z
                    .int()
                    .meta({ description: 'The page number of the posts being returned.' })
                    .exactOptional(),
                  per_page: z
                    .int()
                    .meta({ description: 'The number of posts being returned per page.' })
                    .exactOptional(),
                  posts: z.array(PostSearchResultSchema).exactOptional(),
                  start_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the first post being returned (an integer between 1 and num_posts).',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'The posts and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: "Search current users' posts",
      tags: ['users'],
    }),
    validator(
      'query',
      z.object({
        search: z.string(),
        sort_by: z.string().default('relevance').exactOptional(),
        types: z.string(),
        sources: z.string(),
        group_ids: z
          .string()
          .default('The group IDs of every group the current user is a member of.')
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(257500),
          )
          .exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
        user_state: z.string().default('').exactOptional(),
        include_reposts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/profile-image',
    describeRoute({
      description:
        'Profile images must be at least 90 pixels wide and tall.  And if the image used is not square it will be automatically cropped to be square.\n',
      operationId: 'set_profile_image',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  photo: PhotoResultSchema.exactOptional(),
                  user: CurrentUserSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'The updated user and the photo.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Set a profile image',
      tags: ['users'],
    }),
    validator(
      'form',
      z.object({
        crop: z
          .string()
          .meta({
            description:
              'If the photo needs to be cropped, a JSON encoded object with the crop arguments can be passed. The supported crop arguments are below.  All arguments except rotate are required. <br /><br /> - **original_width**: Original width of the photo before being cropped or rotated (in pixels).<br /> - **original_height**: Original height of the photo before being cropped or rotated (in pixels).<br /> - **x**: The x-coordinate of the top left corner of the cropped area.<br /> - **y**: The y-coordinate of the top left corner of the cropped area.<br /> - **size**: The size of the square cropped area.<br /> - **rotate**: (optional) The number of degrees to rotate the image before cropping.\n  Currently only 90, 180 and 270 are supported which correspond to rotate left, rotate upside down and rotate right.\n<br />\n',
          })
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({
            description:
              'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          })
          .exactOptional(),
        photo: z.file().meta({ description: 'Photo to upload.' }).exactOptional(),
        photo_id: z
          .string()
          .meta({ description: 'Photo to use (if already uploaded).' })
          .exactOptional(),
        set_default: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({
            description:
              "Whether or not to set the photo as the users' default profile image.  Set to 1 to enable and 0 to disable.\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/profile-images',
    describeRoute({
      operationId: 'get_profile_images',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    image: z.string().meta({ description: 'An image URL.' }).exactOptional(),
                    source: z
                      .string()
                      .meta({
                        description:
                          "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'The  users profile images.',
        },
      },
      summary: "List current users' profile images",
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/resend-verification',
    describeRoute({
      operationId: 'resend_account_verification_email',
      responses: {
        '200': { description: 'Verification email was resent.' },
        '400': { description: 'Account already verified.' },
      },
      summary: 'Resend account verification email',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/reset-password',
    describeRoute({
      operationId: 'send_password_reset_email',
      responses: { '200': { description: 'Password reset email was sent.' } },
      summary: 'Send password reset email',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/report',
    describeRoute({
      operationId: 'report_user',
      responses: {
        '200': { description: 'The user was reported.' },
        '400': {
          description:
            'Missing or invalid parameters.  In particular, a user cannot report themselves.',
        },
        '404': { description: 'User or group not found.' },
      },
      summary: 'Report a user',
      tags: ['users'],
    }),
    validator(
      'form',
      z.object({
        group_id: z
          .string()
          .meta({
            description:
              'The ID of the group to report the user to.  This may be disregarded in cases where user_email is set and can be used to automatically identify which group the user should be reported to (because some email addresses are specific to certain groups).\n',
          })
          .exactOptional(),
        message: z.string().meta({ description: 'The body of the message.' }),
        subject: z.string().meta({ description: 'The subject of the message.' }).exactOptional(),
        user_email: z
          .string()
          .meta({
            description:
              'The email of the user to report.  Often users only know to identify other users by their email addresses so allowing users to enter an email address can be easier in certain cases.\n',
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({
            description:
              'The ID of the user to report.  One of user_id or user_email must be passed but only user_id will be used if both are passed.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    describeRoute({
      operationId: 'get_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'User data',
        },
        '404': { description: 'User not found.' },
      },
      summary: 'Retrieve a user',
      tags: ['users'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/display',
    describeRoute({
      description:
        'Retrieve a user and information related to the user (eg. recent posts) that is useful for displaying a more detailed view of the user.\n',
      operationId: 'get_user_and_related_data',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  feedback: z
                    .array(FeedbackSchema)
                    .meta({ description: 'Feedback the current user has left on the user.' })
                    .exactOptional(),
                  offer_count: z
                    .int()
                    .meta({
                      description: 'Count of offer posts made by the user in the last 90 days.',
                    })
                    .exactOptional(),
                  posts: z
                    .array(PostSchema)
                    .meta({
                      description:
                        'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
                    })
                    .exactOptional(),
                  user: UserSchema.exactOptional(),
                  wanted_count: z
                    .int()
                    .meta({
                      description: 'Count of wanted posts made by the user in the last 90 days.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'The user and related data.',
        },
        '404': { description: 'User not found.' },
      },
      summary: 'Retrieve user display info',
      tags: ['users'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/feedback',
    describeRoute({
      description:
        'Allows the current user to submit feedback on a user.  The current user can only leave feedback on a user if the feedback allowed property on that user is set to true (see User definition for more details). And the system will only store the most recent feedback submission that the current user has submitted on a user. If the current user submits feedback multiple times, the newest feedback will overwrite the older feedback. This allows users to update their feedback as long as the feedback allowed property allows it.\n',
      operationId: 'submit_user_feedback',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  feedback: FeedbackSchema.exactOptional(),
                  user: UserSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'The updated user and feedback.',
        },
        '400': { description: 'Missing or invalid parameters.' },
        '404': { description: 'User not found.' },
      },
      summary: 'Submit feedback on a user',
      tags: ['users'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    validator(
      'form',
      z.object({
        category: z
          .string()
          .meta({
            description:
              "For positive feedback, category should not be set. <br /><br /> For negative feedback, category should be set to one of: NO_SHOW, UNRESPONSIVE, LATE_OR_TOO_EARLY, ITEM_NOT_AS_DESCRIBED, BROKEN_PROMISE, RUDE, RESELLER, SELLING, UNWANTED_MESSAGES, COMMUNICATION, OTHER <br /><br /> Below are descriptions for each of these categories: <br /><br /> **NO_SHOW** - The user did not show up when they said they would.<br /> **UNRESPONSIVE** - The user failed to respond when a response was expected.<br /> **LATE_OR_TOO_EARLY** - The user showed up later than they said they would (or too early).<br /> **ITEM_NOT_AS_DESCRIBED** - The user gave away an item that had a misleading on incomplete description.<br /> **BROKEN_PROMISE** - The user broke a promise.<br /> **RUDE** - The user was rude or impolite.<br /> **RESELLER** - The user is obtaining free items to sell on other sites without disclosing their intent to resell.<br /> **SELLING** - The user is selling items on trash nothing.<br /> **UNWANTED_MESSAGES** - The user is sending off-topic or unrelated messages.<br />           **COMMUNICATION** - The users' communication is unclear, confusing or bad.<br /> **OTHER** - This category is for anything that does not fit in any of the above categories.\n",
          })
          .exactOptional(),
        content: z
          .string()
          .max(16384)
          .meta({
            description:
              'A comment written by the current user about the user they are leaving feedback on. This is optional for positive feedback but is required for negative feedback.\n',
          })
          .exactOptional(),
        positive: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'If set to 1, the feedback is positive.  If set to 0, the feedback is negative.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/feedback',
    describeRoute({
      description: 'Allows the current user to remove feedback that they left on a user.\n',
      operationId: 'remove_user_feedback',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ user: UserSchema.exactOptional() })),
            },
          },
          description: 'The updated user.',
        },
        '400': { description: 'Missing or invalid parameters.' },
        '404': { description: 'User not found.' },
      },
      summary: 'Remove feedback on a user',
      tags: ['users'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/posts',
    describeRoute({
      description:
        'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
      operationId: 'get_user_posts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  end_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the last post being returned (an integer between start_index and num_posts).',
                    })
                    .exactOptional(),
                  group_ids: z
                    .array(z.string())
                    .meta({
                      description:
                        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
                    })
                    .exactOptional(),
                  last_listings_view: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
                    })
                    .exactOptional(),
                  num_pages: z
                    .int()
                    .meta({ description: 'The total number of pages available.' })
                    .exactOptional(),
                  num_posts: z
                    .int()
                    .meta({ description: 'The total number of posts available.' })
                    .exactOptional(),
                  page: z
                    .int()
                    .meta({ description: 'The page number of the posts being returned.' })
                    .exactOptional(),
                  per_page: z
                    .int()
                    .meta({ description: 'The number of posts being returned per page.' })
                    .exactOptional(),
                  posts: z.array(PostSchema).exactOptional(),
                  start_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the first post being returned (an integer between 1 and num_posts).',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'The posts and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'List posts by a user',
      tags: ['users'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    validator(
      'query',
      z.object({
        sort_by: z.string().default('date').exactOptional(),
        types: z.string(),
        sources: z.string(),
        group_ids: z
          .string()
          .default('The group IDs of every group the current user is a member of.')
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(257500),
          )
          .exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
        include_reposts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/posts/search',
    describeRoute({
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
      operationId: 'search_user_posts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  end_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the last post being returned (an integer between start_index and num_posts).',
                    })
                    .exactOptional(),
                  group_ids: z
                    .array(z.string())
                    .meta({
                      description:
                        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
                    })
                    .exactOptional(),
                  num_pages: z
                    .int()
                    .meta({ description: 'The total number of pages available.' })
                    .exactOptional(),
                  num_posts: z
                    .int()
                    .meta({ description: 'The total number of posts available.' })
                    .exactOptional(),
                  page: z
                    .int()
                    .meta({ description: 'The page number of the posts being returned.' })
                    .exactOptional(),
                  per_page: z
                    .int()
                    .meta({ description: 'The number of posts being returned per page.' })
                    .exactOptional(),
                  posts: z.array(PostSearchResultSchema).exactOptional(),
                  start_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the first post being returned (an integer between 1 and num_posts).',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'The posts and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Search posts by a user',
      tags: ['users'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    validator(
      'query',
      z.object({
        search: z.string(),
        sort_by: z.string().default('relevance').exactOptional(),
        types: z.string(),
        sources: z.string(),
        group_ids: z
          .string()
          .default('The group IDs of every group the current user is a member of.')
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(257500),
          )
          .exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
        include_reposts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/profile-image',
    describeRoute({
      description:
        'This is designed to be used as the src attribute of an HTML &lt;img&gt; tag to show the profile image of the given user.\n',
      operationId: 'get_profile_image_file',
      responses: {
        '302': {
          description:
            'This endpoint returns an HTTP redirect to a URL that hosts the image. So requests on this endpoint that automatically follow redirects (eg. most browsers) will be redirected to a valid image file.\n',
        },
        '400': { description: 'Invalid default parameter.' },
      },
      summary: "Retrieve a users' profile image",
      tags: ['users'],
    }),
    validator('param', z.object({ user_id: z.string() })),
    validator('query', z.object({ default: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
