import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .put(
    '/users/me',
    sValidator(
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
  .get('/users/me/alerts', (c) => { throw new Error('Not implemented') })
  .put(
    '/users/me/alerts',
    sValidator(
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
    sValidator('param', z.object({ alert_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/email',
    sValidator(
      'form',
      z.object({ address: z.string().meta({ description: 'The new email address.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/users/me/email/not-bouncing', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/me/groups',
    sValidator('query', z.object({ membership: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/location',
    sValidator(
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
    sValidator('query', z.object({ group_ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/me/post-locations', (c) => { throw new Error('Not implemented') })
  .put(
    '/users/me/post-locations',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/users/me/profile-images', (c) => { throw new Error('Not implemented') })
  .post('/users/me/resend-verification', (c) => { throw new Error('Not implemented') })
  .post('/users/me/reset-password', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/report',
    sValidator(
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
  .get('/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/display', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/feedback',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/posts',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('query', z.object({ default: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
