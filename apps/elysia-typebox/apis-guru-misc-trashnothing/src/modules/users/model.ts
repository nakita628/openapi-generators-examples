import { t, type UnwrapSchema } from 'elysia'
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
} from '../../components/schemas'

export const UsersModel = {
  update_current_userBody: t.Form({
    about_me: t.Optional(
      t.String({
        maxLength: 4096,
        description:
          'A short bio a user has written about themselves to help other members get to know them better.',
      }),
    ),
    digest_photos: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Whether or not to include photos in the digest emails. Set to 1 to enable photos and 0 to disable photos.\n',
      }),
    ),
    email_message_delay: t.Optional(
      t.String({
        description:
          "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
      }),
    ),
    email_newsletters: t.Optional(
      t.String({
        description:
          'If set to 1, the user will receive occasional email newsletters from trash nothing.  To disable, set to 0.',
      }),
    ),
    email_post_reminders: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If set to 1, the user will receive emails to remind them to handle their old posts.  To disable, set to 0.',
      }),
    ),
    email_posts_frequency: t.Optional(
      t.String({
        description:
          'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> To turn off new post email notifications, set this to an empty string.\n',
      }),
    ),
    email_search_alerts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If set to 1, the user will receive emails when new posts that match one of their search alerts.  To disable, set to 0.',
      }),
    ),
    firstname: t.Optional(t.String({ maxLength: 64, description: 'The first name of the user.' })),
    last_listings_view: t.Optional(
      t.Date({
        description:
          'The UTC date and time when the user last viewed the newest posts on the All Posts page.',
      }),
    ),
    lastname: t.Optional(t.String({ maxLength: 64, description: 'The last name of the user.' })),
    notify_about_reposts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If set to 1, the user will be notified about reposts. This affects digests and search alerts. If set to 0, the user will not be notified about reposts. <br /><br /> This does not affect the posts that are returned by the /posts endpoint which has an include_reposts option for this purpose. <br /><br /> See the repost_count field of post objects for details about how reposts are identified.\n',
      }),
    ),
    old_password: t.Optional(
      t.String({
        description:
          'The users current password.  This is required when the user is changing their password.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          "A new password for the users' account.  When setting a new password, the old_password parameter must be passed and set to the users' current password. <br /><br /> NOTE: The password and old_password properties can NOT be used when the user property has_password is false.  Instead, use the password reset endpoint to have a new password emailed to the user.\n",
      }),
    ),
    profile_image_source: t.Optional(
      t.String({
        description:
          "The source of the users' profile image. The values this can be set to change dynamically based on the users' account. To get the values that can be used, use the source properties returned by the profile images endpoint.\n",
      }),
    ),
    public_name: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Whether or not the users' first and last name will be visible to other users. Set to 1 to enable and 0 to disable.\n",
      }),
    ),
    public_post_sources: t.Optional(
      t.String({
        description:
          "A comma separated list of the sources to show public posts from. Currently only 'trashnothing' is supported.\nIf not passed, all sources will be enabled.\nIf set to an empty string, no sources will be enabled which effectively disables public posts for the user so that the user will only see posts from the groups they are a member of.  Setting to an empty string is only allowed if the user is a member of one or more groups.\n",
      }),
    ),
    show_all_group_posts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Set to 1 to show all group posts on the main posts page and in the digests.  Set to 0 to only show group posts in the area defined by the users' location.  Can only be set to 0 if the users' location is already set.\n",
      }),
    ),
    special_notices: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email. Set to 1 to enable and 0 to disable.\n',
      }),
    ),
  }),
  get_alertsResponse200: t.Array(AlertSchema),
  create_alertBody: t.Form({
    search: t.String({
      description:
        'When a post matches this search query, an email alert will be sent.  Must have a length >= 2 and < 255 characters.',
    }),
    types: t.String({
      description:
        'A comma separated list of the post types that the alert should match against. The available post types are: offer, wanted\n',
    }),
  }),
  delete_alertParams: t.Object({ alert_id: t.String() }),
  change_emailBody: t.Form({ address: t.String({ description: 'The new email address.' }) }),
  get_current_user_groupsQuery: t.Object({ membership: t.Optional(t.String()) }),
  get_current_user_groupsResponse200: t.Array(GroupSchema),
  update_locationBody: t.Form({
    latitude: t.Numeric(),
    longitude: t.Numeric(),
    name: t.String({
      description:
        'A name that describes the location specified by the given latitude and longitude (must be <= 128 characters).',
    }),
    radius: t.Numeric({
      minimum: 0,
      maximum: 257500,
      description:
        'A radius in meters that defines a circle around the point specified by latitude and longitude. Only posts within the area specified by this circle will be shown.\nIf set to 0, effectively disables public posts for the user.\n',
    }),
  }),
  get_user_group_noticesQuery: t.Object({ group_ids: t.Optional(t.String()) }),
  get_user_group_noticesResponse200: t.Array(GroupNoticeSchema),
  get_post_locationsResponse200: t.Array(
    t.Object({
      latitude: t.Optional(t.Number()),
      longitude: t.Optional(t.Number()),
      name: t.Optional(
        t.String({ description: 'The location name used when submitting new posts.' }),
      ),
    }),
  ),
  save_post_locationBody: t.Form({
    latitude: t.Numeric(),
    longitude: t.Numeric(),
    name: t.String({
      description:
        'A name that describes the location specified by the given latitude and longitude (must be >= 2 characters and <= 30 characters).',
    }),
  }),
  save_post_locationResponse200: t.Array(
    t.Object({
      latitude: t.Optional(t.Number()),
      longitude: t.Optional(t.Number()),
      name: t.Optional(
        t.String({ description: 'The location name used when submitting new posts.' }),
      ),
    }),
  ),
  get_current_user_postsQuery: t.Object({
    sort_by: t.Optional(t.String({ default: 'date' })),
    types: t.String(),
    sources: t.String(),
    group_ids: t.Optional(
      t.String({ default: 'The group IDs of every group the current user is a member of.' }),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    radius: t.Optional(t.Number({ minimum: 0, maximum: 257500 })),
    date_min: t.Optional(t.Date()),
    date_max: t.Optional(t.Date()),
    outcomes: t.Optional(t.String({ default: '' })),
    user_state: t.Optional(t.String({ default: '' })),
    include_reposts: t.Optional(t.Integer({ minimum: 0, maximum: 1, default: 1 })),
  }),
  get_current_user_postsResponse200: t.Object({
    end_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      }),
    ),
    group_ids: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      }),
    ),
    last_listings_view: t.Optional(
      t.Date({
        description:
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      }),
    ),
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of pages available.' }),
    ),
    num_posts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of posts available.' }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the posts being returned.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of posts being returned per page.',
      }),
    ),
    posts: t.Optional(t.Array(PostSchema)),
    start_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      }),
    ),
  }),
  search_current_user_postsQuery: t.Object({
    search: t.String(),
    sort_by: t.Optional(t.String({ default: 'relevance' })),
    types: t.String(),
    sources: t.String(),
    group_ids: t.Optional(
      t.String({ default: 'The group IDs of every group the current user is a member of.' }),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    radius: t.Optional(t.Number({ minimum: 0, maximum: 257500 })),
    date_min: t.Optional(t.Date()),
    date_max: t.Optional(t.Date()),
    outcomes: t.Optional(t.String({ default: '' })),
    user_state: t.Optional(t.String({ default: '' })),
    include_reposts: t.Optional(t.Integer({ minimum: 0, maximum: 1, default: 1 })),
  }),
  search_current_user_postsResponse200: t.Object({
    end_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      }),
    ),
    group_ids: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      }),
    ),
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of pages available.' }),
    ),
    num_posts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of posts available.' }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the posts being returned.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of posts being returned per page.',
      }),
    ),
    posts: t.Optional(t.Array(PostSearchResultSchema)),
    start_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      }),
    ),
  }),
  set_profile_imageBody: t.Form({
    crop: t.Optional(
      t.String({
        description:
          'If the photo needs to be cropped, a JSON encoded object with the crop arguments can be passed. The supported crop arguments are below.  All arguments except rotate are required. <br /><br /> - **original_width**: Original width of the photo before being cropped or rotated (in pixels).<br /> - **original_height**: Original height of the photo before being cropped or rotated (in pixels).<br /> - **x**: The x-coordinate of the top left corner of the cropped area.<br /> - **y**: The y-coordinate of the top left corner of the cropped area.<br /> - **size**: The size of the square cropped area.<br /> - **rotate**: (optional) The number of degrees to rotate the image before cropping.\n  Currently only 90, 180 and 270 are supported which correspond to rotate left, rotate upside down and rotate right.\n<br />\n',
      }),
    ),
    device_pixel_ratio: t.Optional(
      t.Numeric({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        default: 1,
      }),
    ),
    photo: t.Optional(t.File({ description: 'Photo to upload.' })),
    photo_id: t.Optional(t.String({ description: 'Photo to use (if already uploaded).' })),
    set_default: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Whether or not to set the photo as the users' default profile image.  Set to 1 to enable and 0 to disable.\n",
        default: 1,
      }),
    ),
  }),
  set_profile_imageResponse200: t.Object({
    photo: t.Optional(PhotoResultSchema),
    user: t.Optional(CurrentUserSchema),
  }),
  get_profile_imagesResponse200: t.Array(
    t.Object({
      image: t.Optional(t.String({ description: 'An image URL.' })),
      source: t.Optional(
        t.String({
          description:
            "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
        }),
      ),
    }),
  ),
  report_userBody: t.Form({
    group_id: t.Optional(
      t.String({
        description:
          'The ID of the group to report the user to.  This may be disregarded in cases where user_email is set and can be used to automatically identify which group the user should be reported to (because some email addresses are specific to certain groups).\n',
      }),
    ),
    message: t.String({ description: 'The body of the message.' }),
    subject: t.Optional(t.String({ description: 'The subject of the message.' })),
    user_email: t.Optional(
      t.String({
        description:
          'The email of the user to report.  Often users only know to identify other users by their email addresses so allowing users to enter an email address can be easier in certain cases.\n',
      }),
    ),
    user_id: t.Optional(
      t.String({
        description:
          'The ID of the user to report.  One of user_id or user_email must be passed but only user_id will be used if both are passed.',
      }),
    ),
  }),
  get_userParams: t.Object({ user_id: t.String() }),
  get_user_and_related_dataParams: t.Object({ user_id: t.String() }),
  get_user_and_related_dataResponse200: t.Object({
    feedback: t.Optional(
      t.Array(FeedbackSchema, { description: 'Feedback the current user has left on the user.' }),
    ),
    offer_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of offer posts made by the user in the last 90 days.',
      }),
    ),
    posts: t.Optional(
      t.Array(PostSchema, {
        description:
          'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
      }),
    ),
    user: t.Optional(UserSchema),
    wanted_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of wanted posts made by the user in the last 90 days.',
      }),
    ),
  }),
  submit_user_feedbackParams: t.Object({ user_id: t.String() }),
  submit_user_feedbackBody: t.Form({
    category: t.Optional(
      t.String({
        description:
          "For positive feedback, category should not be set. <br /><br /> For negative feedback, category should be set to one of: NO_SHOW, UNRESPONSIVE, LATE_OR_TOO_EARLY, ITEM_NOT_AS_DESCRIBED, BROKEN_PROMISE, RUDE, RESELLER, SELLING, UNWANTED_MESSAGES, COMMUNICATION, OTHER <br /><br /> Below are descriptions for each of these categories: <br /><br /> **NO_SHOW** - The user did not show up when they said they would.<br /> **UNRESPONSIVE** - The user failed to respond when a response was expected.<br /> **LATE_OR_TOO_EARLY** - The user showed up later than they said they would (or too early).<br /> **ITEM_NOT_AS_DESCRIBED** - The user gave away an item that had a misleading on incomplete description.<br /> **BROKEN_PROMISE** - The user broke a promise.<br /> **RUDE** - The user was rude or impolite.<br /> **RESELLER** - The user is obtaining free items to sell on other sites without disclosing their intent to resell.<br /> **SELLING** - The user is selling items on trash nothing.<br /> **UNWANTED_MESSAGES** - The user is sending off-topic or unrelated messages.<br />           **COMMUNICATION** - The users' communication is unclear, confusing or bad.<br /> **OTHER** - This category is for anything that does not fit in any of the above categories.\n",
      }),
    ),
    content: t.Optional(
      t.String({
        maxLength: 16384,
        description:
          'A comment written by the current user about the user they are leaving feedback on. This is optional for positive feedback but is required for negative feedback.\n',
      }),
    ),
    positive: t.Integer({
      maximum: 9007199254740991,
      description: 'If set to 1, the feedback is positive.  If set to 0, the feedback is negative.',
    }),
  }),
  submit_user_feedbackResponse200: t.Object({
    feedback: t.Optional(FeedbackSchema),
    user: t.Optional(UserSchema),
  }),
  remove_user_feedbackParams: t.Object({ user_id: t.String() }),
  remove_user_feedbackResponse200: t.Object({ user: t.Optional(UserSchema) }),
  get_user_postsParams: t.Object({ user_id: t.String() }),
  get_user_postsQuery: t.Object({
    sort_by: t.Optional(t.String({ default: 'date' })),
    types: t.String(),
    sources: t.String(),
    group_ids: t.Optional(
      t.String({ default: 'The group IDs of every group the current user is a member of.' }),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    radius: t.Optional(t.Number({ minimum: 0, maximum: 257500 })),
    date_min: t.Optional(t.Date()),
    date_max: t.Optional(t.Date()),
    outcomes: t.Optional(t.String({ default: '' })),
    include_reposts: t.Optional(t.Integer({ minimum: 0, maximum: 1, default: 1 })),
  }),
  get_user_postsResponse200: t.Object({
    end_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      }),
    ),
    group_ids: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      }),
    ),
    last_listings_view: t.Optional(
      t.Date({
        description:
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      }),
    ),
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of pages available.' }),
    ),
    num_posts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of posts available.' }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the posts being returned.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of posts being returned per page.',
      }),
    ),
    posts: t.Optional(t.Array(PostSchema)),
    start_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      }),
    ),
  }),
  search_user_postsParams: t.Object({ user_id: t.String() }),
  search_user_postsQuery: t.Object({
    search: t.String(),
    sort_by: t.Optional(t.String({ default: 'relevance' })),
    types: t.String(),
    sources: t.String(),
    group_ids: t.Optional(
      t.String({ default: 'The group IDs of every group the current user is a member of.' }),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    radius: t.Optional(t.Number({ minimum: 0, maximum: 257500 })),
    date_min: t.Optional(t.Date()),
    date_max: t.Optional(t.Date()),
    outcomes: t.Optional(t.String({ default: '' })),
    include_reposts: t.Optional(t.Integer({ minimum: 0, maximum: 1, default: 1 })),
  }),
  search_user_postsResponse200: t.Object({
    end_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      }),
    ),
    group_ids: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      }),
    ),
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of pages available.' }),
    ),
    num_posts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of posts available.' }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the posts being returned.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of posts being returned per page.',
      }),
    ),
    posts: t.Optional(t.Array(PostSearchResultSchema)),
    start_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      }),
    ),
  }),
  get_profile_image_fileParams: t.Object({ user_id: t.String() }),
  get_profile_image_fileQuery: t.Object({ default: t.Optional(t.String()) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
