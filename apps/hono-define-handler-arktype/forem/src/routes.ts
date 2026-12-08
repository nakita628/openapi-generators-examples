import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ImageUrlSchema = type({ url: 'string.url' }).describe(
  "An image hosted by this Forem, usable in body_markdown or as an article's main_image",
)

export type ImageUrl = typeof ImageUrlSchema.infer

export const ArticleFlareTagSchema = type({
  'name?': 'string',
  'bg_color_hex?': type('string | null').describe('Background color (hexadecimal)'),
  'text_color_hex?': type('string | null').describe('Text color (hexadecimal)'),
}).describe('Flare tag of the article')

export type ArticleFlareTag = typeof ArticleFlareTagSchema.infer

export const SharedUserSchema = type({
  'name?': 'string',
  'username?': 'string',
  'twitter_username?': 'string | null',
  'github_username?': 'string | null',
  'website_url?': 'string.url | null',
  'profile_image?': type('string').describe('Profile image (640x640)'),
  'profile_image_90?': type('string').describe('Profile image (90x90)'),
}).describe('The resource creator')

export type SharedUser = typeof SharedUserSchema.infer

export const SharedOrganizationSchema = type({
  'name?': 'string',
  'username?': 'string',
  'slug?': 'string',
  'profile_image?': type('string.url').describe('Profile image (640x640)'),
  'profile_image_90?': type('string.url').describe('Profile image (90x90)'),
}).describe('The organization the resource belongs to')

export type SharedOrganization = typeof SharedOrganizationSchema.infer

export const ArticleIndexSchema = type({
  type_of: 'string',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string',
  description: 'string',
  cover_image: 'string.url | null',
  readable_publish_date: 'string',
  social_image: 'string.url',
  tag_list: 'string[]',
  tags: 'string',
  slug: 'string',
  path: 'string',
  url: 'string.url',
  canonical_url: 'string.url',
  positive_reactions_count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  public_reactions_count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  edited_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  crossposted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  published_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_comment_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  published_timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Crossposting or published date time'),
  reading_time_minutes: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Reading time, in minutes'),
  'ai_disclosure_level?': type(
    "'not_disclosed' | 'no_ai' | 'some_ai' | 'fully_autonomous'",
  ).describe('Level of AI tooling usage disclosure'),
  'ai_disclosure_label?': type('string').describe('Human-readable label of AI disclosure'),
  user: SharedUserSchema,
  'flare_tag?': ArticleFlareTagSchema,
  'organization?': SharedOrganizationSchema,
  comments_count: 'unknown',
}).describe('Representation of an article or post returned in a list')

export type ArticleIndex = typeof ArticleIndexSchema.infer

export const VideoArticleSchema = type({
  'type_of?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'path?': 'string',
  'cloudinary_video_url?': 'string',
  'title?': 'string',
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'video_duration_in_minutes?': 'string',
  'video_source_url?': 'string',
  'user?': type({ 'name?': 'string' }).describe('Author of the article'),
}).describe('Representation of an Article with video')

export type VideoArticle = typeof VideoArticleSchema.infer

export const ArticleSchema = type({
  'article?': type({
    'title?': 'string',
    'body_markdown?': 'string',
    'published?': 'boolean',
    'series?': 'string | null',
    'main_image?': 'string | null',
    'canonical_url?': 'string | null',
    'description?': 'string',
    'tags?': type('string[]').describe('Up to 4 tags, as an array of strings'),
    'organization_id?': 'number.integer | null',
    'ai_disclosure_level?': type(
      "'not_disclosed' | 'no_ai' | 'some_ai' | 'fully_autonomous'",
    ).describe('Level of AI tooling usage disclosure'),
  }),
}).describe('Representation of an Article to be created/updated')

export type Article = typeof ArticleSchema.infer

export const OrganizationSchema = type({
  'type_of?': 'string',
  'username?': 'string',
  'name?': 'string',
  'summary?': 'string',
  'twitter_username?': 'string',
  'github_username?': 'string',
  'url?': 'string',
  'location?': 'string',
  'joined_at?': 'string',
  'tech_stack?': 'string',
  'tag_line?': 'string | null',
  'story?': 'string | null',
}).describe('Representation of an Organization')

export type Organization = typeof OrganizationSchema.infer

export const FollowedTagSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Tag id'),
  name: 'string',
  points: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).describe('Representation of a followed tag')

export type FollowedTag = typeof FollowedTagSchema.infer

export const TagSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Tag id'),
  'name?': 'string',
  'bg_color_hex?': 'string | null',
  'text_color_hex?': 'string | null',
  'short_summary?': 'string | null',
}).describe('Representation of a tag')

export type Tag = typeof TagSchema.infer

export const ExtendedTagSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Tag id'),
  name: 'string',
  pretty_name: 'string | null',
  short_summary: 'string | null',
  supported: 'boolean',
  wiki_body_markdown: 'string | null',
  context_note_instructions: 'string | null',
  bg_color_hex: 'string | null',
  text_color_hex: 'string | null',
}).describe('Representation of a tag with its editable fields, returned when a tag is updated')

export type ExtendedTag = typeof ExtendedTagSchema.infer

export const PageSchema = type({
  title: type('string').describe('Title of the page'),
  slug: type('string').describe('Used to link to this page in URLs, must be unique and URL-safe'),
  description: type('string').describe('For internal use, helps similar pages from one another'),
  'body_markdown?': type('string | null').describe('The text (in markdown) of the ad (required)'),
  'body_json?': type('string | null').describe('For JSON pages, the JSON body'),
  'body_html?': type('string | null').describe(
    'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
  ),
  'is_top_level_path?': type('boolean').describe(
    "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
  ),
  'social_image?': type(type({})).or('null'),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The ID of the organization the page belongs to, if any'),
  'event_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The ID of the event the page belongs to, if any'),
  'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display order position for organization pages',
  ),
  'show_in_navigation?': type('boolean').describe(
    'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
  ),
  template: type(
    "'contained' | 'full_within_layout' | 'nav_bar_included' | 'json' | 'css' | 'txt' | 'embed_html'",
  ).describe('Controls what kind of layout the page is rendered in'),
}).describe('Representation of a page object')

export type Page = typeof PageSchema.infer

export const SharedPodcastSchema = type({
  'title?': 'string',
  'slug?': 'string',
  'image_url?': type('string.url').describe('Podcast image url'),
}).describe('The podcast that the resource belongs to')

export type SharedPodcast = typeof SharedPodcastSchema.infer

export const PodcastEpisodeIndexSchema = type({
  type_of: 'string',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  class_name: 'string',
  path: 'string',
  title: 'string',
  image_url: type('string.url').describe('Podcast episode image url or podcast image url'),
  podcast: SharedPodcastSchema,
}).describe('Representation of a podcast episode returned in a list')

export type PodcastEpisodeIndex = typeof PodcastEpisodeIndexSchema.infer

export const ProfileImageSchema = type({
  'type_of?': type('string').describe('Return profile_image'),
  'image_of?': type('string').describe(
    'Determines the type of the profile image owner (user or organization)',
  ),
  'profile_image?': type('string').describe('Profile image (640x640)'),
  'profile_image_90?': type('string').describe('Profile image (90x90)'),
}).describe('A profile image object')

export type ProfileImage = typeof ProfileImageSchema.infer

export const UserSchema = type({
  'type_of?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'username?': 'string',
  'name?': 'string',
  'summary?': 'string | null',
  'twitter_username?': 'string',
  'github_username?': 'string',
  'website_url?': 'string | null',
  'location?': 'string | null',
  'joined_at?': 'string',
  'profile_image?': 'string',
}).describe('The representation of a user returned in a list')

export type User = typeof UserSchema.infer

export const ExtendedUserSchema = type({
  'type_of?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'username?': 'string',
  'name?': 'string',
  'summary?': 'string | null',
  'twitter_username?': 'string',
  'github_username?': 'string',
  'email?': type('string | null').describe(
    'Email (requires authentication and if user allows displaying email on their profile) or nil',
  ),
  'website_url?': 'string | null',
  'location?': 'string | null',
  'joined_at?': 'string',
  'profile_image?': 'string',
  'badge_ids?': type('number.integer[]').describe('ids of the badges awarded to the user'),
}).describe('The representation of a user')

export type ExtendedUser = typeof ExtendedUserSchema.infer

export const MyUserSchema = type({
  'type_of?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'username?': 'string',
  'name?': 'string',
  'summary?': 'string | null',
  'twitter_username?': 'string',
  'github_username?': 'string',
  'email?': type('string | null').describe(
    "Authenticated user's own email address, always returned regardless of display_email_on_profile setting",
  ),
  'website_url?': 'string | null',
  'location?': 'string | null',
  'joined_at?': 'string',
  'profile_image?': 'string',
  'badge_ids?': type('number.integer[]').describe('ids of the badges awarded to the user'),
  'followers_count?': 'number.integer',
}).describe('The representation of a user when accessed by themselves')

export type MyUser = typeof MyUserSchema.infer

export const CommentSchema = type({
  'type_of?': 'string',
  'id_code?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'image_url?': type('string.url').describe('Podcast image url'),
  'ai_disclosure_level?': type(
    "'not_disclosed' | 'no_ai' | 'some_ai' | 'fully_autonomous'",
  ).describe('Level of AI tooling usage disclosure'),
  'ai_disclosure_label?': type('string').describe('Human-readable label of AI disclosure'),
}).describe('A Comment on an Article or Podcast Episode')

export type Comment = typeof CommentSchema.infer

export const UserInviteParamSchema = type({
  'email?': 'string',
  'name?': 'string | null',
}).describe('User invite parameters')

export type UserInviteParam = typeof UserInviteParamSchema.infer

export const BillboardSchema = type({
  'id?': type('number.integer').describe('The ID of the Billboard'),
  name: type('string').describe('For internal use, helps distinguish ads from one another'),
  body_markdown: type('string').describe('The text (in markdown) of the ad (required)'),
  'approved?': type('boolean').describe('Ad must be both published and approved to be in rotation'),
  'published?': type('boolean').describe(
    'Ad must be both published and approved to be in rotation',
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.',
    ),
  'organization_id?': type('number.integer | null').describe(
    'Identifies the organization to which the ad belongs',
  ),
  'creator_id?': type('number.integer | null').describe('Identifies the user who created the ad.'),
  placement_area: type
    .enumerated(
      'sidebar_left',
      'sidebar_left_2',
      'sidebar_right',
      'sidebar_right_second',
      'sidebar_right_third',
      'feed_first',
      'feed_second',
      'feed_third',
      'home_hero',
      'footer',
      'page_fixed_bottom',
      'post_fixed_bottom',
      'post_body_bottom',
      'post_body_bottom_secondary',
      'post_sidebar',
      'post_sidebar_secondary',
      'post_comments',
      'post_comments_secondary',
      'post_comments_mid',
      'digest_first',
      'digest_second',
      'external_feed',
      'agent_post',
      'agent_page',
    )
    .describe('Identifies which area of site layout the ad can appear in'),
  'tag_list?': type('string').describe(
    'Tags on which this ad can be displayed (blank is all/any tags)',
  ),
  'exclude_article_ids?': type('string | null').describe(
    'Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs',
  ),
  'audience_segment_id?': type('number.integer').describe(
    'Specifies a specific audience segment who will see this billboard',
  ),
  'audience_segment_type?': type(
    "'manual' | 'trusted' | 'posted' | 'no_posts_yet' | 'dark_theme' | 'light_theme' | 'no_experience' | 'experience1' | 'experience2' | 'experience3' | 'experience4' | 'experience5'",
  ).describe(
    'Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)',
  ),
  'target_geolocations?': type('string[]').describe(
    'Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)',
  ),
  'display_to?': type("'all' | 'logged_in' | 'logged_out'").describe(
    'Potentially limits visitors to whom the ad is visible',
  ),
  'render_mode?': type("'forem_markdown' | 'raw'").describe(
    'Controls whether body_markdown is rendered as Forem Markdown or raw HTML',
  ),
  'isolate_content?': type('boolean').describe(
    'When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox',
  ),
  'type_of?': type("'in_house' | 'community' | 'external'").describe(
    "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
  ),
}).describe('Billboard, aka Widget, ex. Display Ad')

export type Billboard = typeof BillboardSchema.infer

export const BillboardCampaignSchema = type({
  'id?': type('number.integer').describe('The ID of the BillboardCampaign'),
  name: type('string').describe('The campaign name (required)'),
  'organization_id?': type('number.integer | null').describe(
    'Optional organization that owns the campaign',
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the campaign expires and its billboards are taken down'),
  'max_impressions_count?': type('number.integer').describe(
    "Total impression cap across the campaign's billboards (0 means no cap)",
  ),
  'max_clicks_count?': type('number.integer').describe(
    "Total click cap across the campaign's billboards (0 means no cap)",
  ),
  'ideal_daily_impressions?': type('number.integer').describe(
    'Target daily impressions for automated 10-minute titration (0 disables pacing)',
  ),
  'delivery_throttle_rate?': type('number').describe(
    'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'Groups billboards that share delivery caps, an end date, and ideal daily impression pacing',
)

export type BillboardCampaign = typeof BillboardCampaignSchema.infer

export const SegmentSchema = type({
  'id?': type('number.integer').describe('The ID of the segment'),
  'type_of?': type("'manual'").describe(
    'Marks the segment as manually managed (other types are internal)',
  ),
  'user_count?': type('number.integer').describe('The current number of users in the segment'),
}).describe('A manually managed audience segment')

export type Segment = typeof SegmentSchema.infer

export const SegmentUserIdsSchema = type({
  'user_ids?': type('number.integer[]').and(type('unknown[] <= 10000')),
})

export type SegmentUserIds = typeof SegmentUserIdsSchema.infer

export const AgentSessionIndexSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  slug: 'string',
  title: 'string',
  tool_name: type('string').describe('Tool that produced the session (e.g. claude_code, codex)'),
  total_messages: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  published: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
}).describe('Representation of an agent session returned in a list or after creation')

export type AgentSessionIndex = typeof AgentSessionIndexSchema.infer

export const AgentSessionShowSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  slug: 'string',
  title: 'string',
  tool_name: type('string').describe('Tool that produced the session (e.g. claude_code, codex)'),
  total_messages: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  curated_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of curated messages selected for display',
  ),
  published: 'boolean',
  'metadata?': type(type({})).or('null').describe('Session metadata (tool-specific)'),
  messages: type(type({})).array().describe('All normalized messages in the session'),
  slices: type(type({})).array().describe('Named slices grouping message ranges'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
}).describe('Full representation of an agent session including messages and curation data')

export type AgentSessionShow = typeof AgentSessionShowSchema.infer

export const PollOptionSchema = type({
  type_of: type("'poll_option'").describe('Resource discriminator'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  markdown: type('string | null').describe('Option text in markdown'),
  processed_html: type('string | null').describe('Option text rendered as HTML'),
  position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display order within the poll',
  ),
  poll_votes_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of votes for this option',
  ),
  'supplementary_text?': type('string | null').describe(
    'Additional descriptive text for the option',
  ),
}).describe('A single option within a poll')

export type PollOption = typeof PollOptionSchema.infer

export const PollSchema = type({
  type_of: type("'poll'").describe('Resource discriminator'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  prompt_markdown: type('string | null').describe('Question text in markdown'),
  prompt_html: type('string | null').describe('Question text rendered as HTML'),
  poll_type_of: type("'single_choice' | 'multiple_choice' | 'scale' | 'text_input'").describe(
    'Poll question type: single_choice, multiple_choice, scale, or text_input',
  ),
  position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display order within the survey',
  ),
  poll_votes_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of votes across all options',
  ),
  poll_skips_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of users who skipped this poll',
  ),
  poll_options_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of options in this poll',
  ),
  'scale_min?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Minimum value for scale polls'),
  'scale_max?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Maximum value for scale polls'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  poll_options: type(PollOptionSchema).array().describe('The available options for this poll'),
}).describe('A poll (question) belonging to a survey or article')

export type Poll = typeof PollSchema.infer

export const SurveySchema = type({
  type_of: type("'survey'").describe('Resource discriminator'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  title: 'string',
  slug: 'string',
  survey_type_of: type("'community_pulse' | 'industry' | 'fun' | 'beta_testing'").describe(
    'Survey category',
  ),
  'active?': type('boolean | null').describe('Whether the survey is currently active'),
  display_title: type('boolean').describe('Whether to show the title to respondents'),
  allow_resubmission: type('boolean').describe('Whether users can submit multiple times'),
  'daily_email_distributions?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Daily email distributions count'),
  'extra_email_context_paragraph?': type('string | null').describe(
    'Optional context paragraph for emails',
  ),
  'target_response_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Target response count'),
  'target_completion_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Target completion date in the future'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a survey')

export type Survey = typeof SurveySchema.infer

export const SurveyWithPollsSchema = type(SurveySchema)
  .and(
    type({
      polls: type(PollSchema).array().describe('All polls in the survey, ordered by position'),
    }),
  )
  .describe('Representation of a survey including its polls and poll options')

export type SurveyWithPolls = typeof SurveyWithPollsSchema.infer

export const SurveyInputSchema = type({
  survey: type({
    'title?': type('string').describe('Title of the survey'),
    'survey_type_of?': type("'community_pulse' | 'industry' | 'fun' | 'beta_testing'").describe(
      'Survey category',
    ),
    'type_of?': type("'community_pulse' | 'industry' | 'fun' | 'beta_testing'").describe(
      'Survey category (alias of survey_type_of)',
    ),
    'active?': type('boolean').describe('Whether the survey is active'),
    'display_title?': type('boolean').describe('Whether to show the title to respondents'),
    'allow_resubmission?': type('boolean').describe('Whether users can submit multiple times'),
    'daily_email_distributions?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Daily email distributions count'),
    'extra_email_context_paragraph?': type('string | null').describe(
      'Optional context paragraph for emails',
    ),
    'target_response_count?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Target response count'),
    'target_completion_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Target completion date in the future'),
    'polls?': type(
      type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the poll to update, omit for new polls'),
        'prompt_markdown?': type('string').describe('Question text in markdown'),
        'poll_type_of?': type(
          "'single_choice' | 'multiple_choice' | 'scale' | 'text_input'",
        ).describe('Poll type'),
        'type_of?': type("'single_choice' | 'multiple_choice' | 'scale' | 'text_input'").describe(
          'Poll type (alias of poll_type_of)',
        ),
        'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Display order within survey',
        ),
        'scale_min?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Minimum value for scale polls',
        ),
        'scale_max?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximum value for scale polls',
        ),
        '_destroy?': type('boolean').describe('Set to true to destroy this poll'),
        'poll_options?': type(
          type({
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the option to update, omit for new options'),
            'markdown?': type('string').describe('Option markdown text'),
            'supplementary_text?': type('string').describe('Optional supplementary text'),
            'position?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Display order within poll'),
            '_destroy?': type('boolean').describe('Set to true to destroy this option'),
          }),
        ).array(),
      }),
    ).array(),
  }),
}).describe('Parameters for creating or updating a survey')

export type SurveyInput = typeof SurveyInputSchema.infer

export const PollVoteSchema = type({
  type_of: type("'poll_vote'").describe('Resource discriminator'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  poll_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  poll_option_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  user_email: 'string.email',
  session_start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a single poll vote cast by a user')

export type PollVote = typeof PollVoteSchema.infer

export const PollTextResponseSchema = type({
  type_of: type("'poll_text_response'").describe('Resource discriminator'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  poll_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  user_email: 'string.email',
  text_content: 'string',
  session_start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a free-text response to a text-input poll')

export type PollTextResponse = typeof PollTextResponseSchema.infer

export const TrendSchema = type({
  type_of: 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  slug: 'string',
  'description?': 'string | null',
  key_questions: 'string[]',
  score: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  articles_count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cover_image?': 'string.url | null',
  first_observed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_observed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a trend')

export type Trend = typeof TrendSchema.infer

export const ConceptDailyMetricSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  articles_count: 'number.integer',
  comments_count: 'number.integer',
  page_views: 'number.integer',
  reactions_count: 'number.integer',
  popularity_score: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).describe('Representation of daily metrics for a concept')

export type ConceptDailyMetric = typeof ConceptDailyMetricSchema.infer

export const ConceptSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  slug: 'string',
  'description?': 'string | null',
  'parent_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'similarity_threshold?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'daily_metrics?': type(ConceptDailyMetricSchema).array(),
  'top_articles?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'title?': 'string',
      'slug?': 'string',
      'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'published_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  ).array(),
}).describe('Representation of a concept')

export type Concept = typeof ConceptSchema.infer

export const RequestRedirectSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  original_url: 'string',
  destination_url: 'string',
  request_domain: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a request redirect')

export type RequestRedirect = typeof RequestRedirectSchema.infer

export const BadgeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  title: 'string',
  slug: 'string',
  description: 'string',
  'badge_image?': type(type({ 'url?': 'string' })).or('null'),
  'credits_awarded?': 'number.integer',
  'allow_multiple_awards?': 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a badge')

export type Badge = typeof BadgeSchema.infer

export const BadgeAchievementSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  badge_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rewarding_context_message_markdown?': 'string | null',
  'include_default_description?': 'boolean',
  'metadata?': type({}).describe('Key/value data supplied for context'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a badge achievement')

export type BadgeAchievement = typeof BadgeAchievementSchema.infer

export const RecommendedArticlesListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  placement_area: 'string',
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  article_ids: 'number.integer[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of a recommended articles list')

export type RecommendedArticlesList = typeof RecommendedArticlesListSchema.infer

export const SubforemSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  domain: 'string',
  root: 'boolean',
  name: 'string',
  description: 'string',
  logo_image_url: 'string',
  cover_image_url: 'string',
}).describe('Representation of a subforem')

export type Subforem = typeof SubforemSchema.infer

export const EventSummarySchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'membership_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  title: 'string',
  event_name_slug: 'string',
  event_variation_slug: 'string',
  path: 'string',
  'description?': 'string | null',
  type_of: "'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  published: 'boolean',
  'primary_stream_url?': 'string | null',
  'bg_color_hex?': 'string | null',
  'cover_image_url?': 'string | null',
  'banner_image_url?': 'string | null',
  status: "'live' | 'upcoming' | 'ended'",
  'position?': 'number.integer',
  'role?': 'string | null',
  'featured?': 'boolean',
}).describe('Compact event summary with hierarchy membership metadata')

export type EventSummary = typeof EventSummarySchema.infer

export const EventScheduleSummarySchema = type({
  hero_state: "'live' | 'upcoming' | 'past' | 'empty'",
  'hero_sub_event?': type(EventSummarySchema).or('null'),
  live_count: 'number.integer',
  upcoming_count: 'number.integer',
  past_count: 'number.integer',
  total_count: 'number.integer',
}).describe('Live and upcoming sub-event schedule summary for a parent event')

export type EventScheduleSummary = typeof EventScheduleSummarySchema.infer

export const EventMembershipSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  parent_event_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  child_event_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  position: 'number.integer',
  'role?': 'string | null',
  featured: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'child_event?': type(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'title?': 'string',
      'event_name_slug?': 'string',
      'event_variation_slug?': 'string',
      'path?': 'string',
      'description?': 'string | null',
      'type_of?': "'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'",
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'published?': 'boolean',
      'primary_stream_url?': 'string | null',
      'bg_color_hex?': 'string | null',
      'cover_image_url?': 'string | null',
      'banner_image_url?': 'string | null',
      'status?': "'live' | 'upcoming' | 'ended'",
    }),
  ).or('null'),
}).describe('Many-to-many parent/child relationship between two events')

export type EventMembership = typeof EventMembershipSchema.infer

export const EventMembershipInputSchema = type({
  event_membership: type({
    'child_event_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'position?': type('number.integer').describe(
      'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
    ),
    'role?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    ).or('null'),
    'featured?': 'boolean',
  }),
}).describe('Parameters to attach or update a sub-event membership')

export type EventMembershipInput = typeof EventMembershipInputSchema.infer

export const EventMembershipsResponseSchema = type({
  event_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  hero_state: "'live' | 'upcoming' | 'past' | 'empty'",
  'hero_sub_event?': type(EventSummarySchema).or('null'),
  live_sub_events: type(EventSummarySchema).array(),
  upcoming_sub_events: type(EventSummarySchema).array(),
  past_sub_events: type(EventSummarySchema).array(),
  sub_events: type(EventSummarySchema).array(),
  parent_events: type(EventSummarySchema).array(),
}).describe('Full hierarchy and categorized sub-event schedule for an event')

export type EventMembershipsResponse = typeof EventMembershipsResponseSchema.infer

export const EventSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  title: 'string',
  event_name_slug: 'string',
  event_variation_slug: 'string',
  'description?': 'string | null',
  'full_details?': type('string | null').describe(
    'Full text dump of all event details, intended for agent and API consumption.',
  ),
  type_of: "'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  published: 'boolean',
  'elevated?': 'boolean',
  'priority_elevation?': 'boolean',
  'allow_articles?': 'boolean',
  'primary_stream_url?': 'string | null',
  'bg_color_hex?': 'string | null',
  'banner_image_url?': type('string | null').describe(
    'Wide page banner image URL (1600x320, 5:1).',
  ),
  'social_image_url?': type('string | null').describe(
    'Social sharing (og:image) and event card image URL (1200x630, 1.91:1).',
  ),
  'broadcast_config?': "'no_broadcast' | 'tagged_broadcast' | 'global_broadcast'",
  'broadcast_ended_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'user_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'organization_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'page_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'data?': type(type({})).or('null'),
  'tags_array?': 'string[]',
  'cached_tag_list?': 'string | null',
  'parent_event_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'sub_event_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'parent_events?': type(EventSummarySchema).array(),
  'sub_events?': type(EventSummarySchema).array(),
  'schedule?': EventScheduleSummarySchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Representation of an event')

export type Event = typeof EventSchema.infer

export const EventInputSchema = type({
  event: type({
    title: 'string',
    event_name_slug: 'string',
    event_variation_slug: 'string',
    'description?': 'string | null',
    'body_markdown?': 'string | null',
    'full_details?': type('string | null').describe('Full text dump of all event details.'),
    'primary_stream_url?': 'string | null',
    'published?': 'boolean',
    'elevated?': 'boolean',
    'priority_elevation?': type('boolean').describe(
      'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
    ),
    'allow_articles?': 'boolean',
    'bg_color_hex?': 'string | null',
    start_time: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    end_time: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'type_of?': "'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'",
    'organization_id?': 'number.integer | null',
    'cover_image?': type('File | null').describe(
      'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
    ),
    'banner_image?': type('File | null').describe(
      'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
    ),
    'tag_list?': 'string | null',
    'parent_event_ids?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
    'sub_event_ids?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
    'sub_event_memberships?': type(
      type({
        child_event_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'position?': 'number.integer',
        'role?': 'string | null',
        'featured?': 'boolean',
      }),
    ).array(),
    'data?': type(type({})).or('null'),
  }),
}).describe('Representation of an Event to be created/updated')

export type EventInput = typeof EventInputSchema.infer

export const PageParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
export const PerPageParam10to1000ParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  )
export const PerPageParam24to1000ParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  )
export const PerPageParam30to1000ParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  )
export const PerPageParam30to100ParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const PerPageParam80to1000ParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  )
export const ListingCategoryParamParamsSchema = type('string')

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'api-key',
  in: 'header',
  description:
    'API Key authentication.\n\nAuthentication for some endpoints, like write operations on the\nArticles API require a DEV API key.\n\nAll authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.\n\n### Getting an API key\n\nTo obtain one, please follow these steps:\n\n  - visit https://dev.to/settings/extensions\n  - in the "DEV API Keys" section create a new key by adding a\n    description and clicking on "Generate API Key"\n\n    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)\n\n  - You\'ll see the newly generated key in the same view\n    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)',
}
export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'Short-lived RS256 RFC 9068 access token issued by the configured delegation service and verified against its configured JWKS. The issuer authorizes the client and requested operation before minting the token; Forem validates the token and resolves its subject and owner to a local user. An invalid token returns 401; an unavailable trust dependency with no usable cached key returns 503.',
}

export const getApiAgentSessionsHandler = defineHandler({
  response: { '~standard': type(AgentSessionIndexSchema).array()['~standard'] },
})

export const postApiAgentSessionsHandler = defineHandler({
  json: {
    '~standard': type({
      'title?': type('string').describe('Title for the session (auto-generated if omitted)'),
      curated_data: type('string').describe(
        'JSON string of curated session data with messages array and metadata.',
      ),
      's3_key?': type('string').describe('S3 object key from presign endpoint (optional).'),
      'tool_name?': type(
        "'antigravity_cli' | 'claude_code' | 'codex' | 'gemini_cli' | 'github_copilot' | 'opencode' | 'pi'",
      ).describe('Tool that produced the session (e.g. claude_code, codex).'),
    })['~standard'],
  },
  response: { '~standard': AgentSessionIndexSchema['~standard'] },
})

export const getApiAgentSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AgentSessionShowSchema['~standard'] },
})

export const postApiAgentSessionsPresignHandler = defineHandler({
  json: {
    '~standard': type({
      content_length: type('number.integer >= 1 & number.integer <= 10485760').describe(
        'Exact size of the raw transcript in bytes.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      s3_key: 'string',
      presigned_url: 'string',
      headers: type({
        'Content-Type': 'string',
        'Content-Length': 'string',
        'x-amz-acl': 'string',
      }).describe('Headers to send with the PUT to presigned_url. Each is part of the signature.'),
    })['~standard'],
  },
})

export const getApiAgentSessionsIdRawUrlHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ raw_url: 'string' })['~standard'] },
})

export const getApiAnalyticsTotalsHandler = defineHandler({
  query: {
    '~standard': type({
      'article_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'organization_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAnalyticsHistoricalHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      'end?': 'string',
      'article_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'organization_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAnalyticsPastDayHandler = defineHandler({
  query: {
    '~standard': type({
      'article_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'organization_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAnalyticsReferrersHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': 'string',
      'end?': 'string',
      'article_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'organization_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAnalyticsTopContributorsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': 'string',
      'end?': 'string',
      'article_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'organization_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAnalyticsFollowerEngagementHandler = defineHandler({
  query: { '~standard': type({ 'start?': 'string', 'end?': 'string' })['~standard'] },
})

export const getApiAnalyticsDashboardHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': 'string',
      'end?': 'string',
      'article_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'organization_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAnalyticsHeatmapHandler = defineHandler({
  query: { '~standard': type({ 'end?': 'string' })['~standard'] },
})

export const getApiArticlesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'tag?': 'string',
      'tags?': 'string',
      'tags_exclude?': 'string',
      'username?': 'string',
      'state?': "'fresh' | 'rising' | 'all'",
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 730',
        ),
      'collection_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const postApiArticlesHandler = defineHandler({
  json: { '~standard': ArticleSchema['~standard'] },
})

export const getApiArticlesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 730'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiArticlesLatestHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiArticlesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiArticlesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': ArticleSchema['~standard'] },
})

export const getApiArticlesUsernameSlugHandler = defineHandler({
  param: { '~standard': type({ username: 'string', slug: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiArticlesMeHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiArticlesMePublishedHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiArticlesMeUnpublishedHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiArticlesMeAllHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const putApiArticlesIdUnpublishHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: { '~standard': type({ 'note?': 'string' })['~standard'] },
})

export const getApiArticlesSemanticSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'threshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'id?': 'number.integer',
        'title?': 'string',
        'description?': 'string | null',
        'cover_image?': 'string | null',
        'slug?': 'string',
        'path?': 'string',
        'url?': 'string',
        'comments_count?': 'number.integer',
        'public_reactions_count?': 'number.integer',
        'published_at?': 'string',
        'distance?': 'number',
        'similarity?': 'number',
      }),
    ).array()['~standard'],
  },
})

export const postApiArticlesPreviewHandler = defineHandler({
  json: { '~standard': ArticleSchema['~standard'] },
  response: {
    '~standard': type({
      'processed_html?': 'string',
      'body_html?': 'string',
      'title?': 'string | null',
      'description?': 'string | null',
      'tags?': 'string[] | null',
      'cover_image?': 'string | null',
      'reading_time_minutes?': 'number.integer',
      'ai_disclosure_level?': 'string | null',
    })['~standard'],
  },
})

export const getApiSegmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(SegmentSchema).array()['~standard'] },
})

export const postApiSegmentsHandler = defineHandler({})

export const getApiSegmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiSegmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const getApiSegmentsIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const putApiSegmentsIdAddUsersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': SegmentUserIdsSchema['~standard'] },
})

export const putApiSegmentsIdRemoveUsersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': SegmentUserIdsSchema['~standard'] },
})

export const getApiBadgeAchievementsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(BadgeAchievementSchema).array()['~standard'] },
})

export const postApiBadgeAchievementsHandler = defineHandler({
  json: {
    '~standard': type({
      'badge_achievement?': type({
        user_id: 'number.integer',
        badge_id: 'number.integer',
        'rewarding_context_message_markdown?': 'string',
        'include_default_description?': 'boolean',
        'metadata?': type({}),
      }),
    })['~standard'],
  },
  response: { '~standard': BadgeAchievementSchema['~standard'] },
})

export const getApiBadgeAchievementsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BadgeAchievementSchema['~standard'] },
})

export const deleteApiBadgeAchievementsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiBadgesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(BadgeSchema).array()['~standard'] },
})

export const postApiBadgesHandler = defineHandler({
  json: {
    '~standard': type({
      'badge?': type({
        title: 'string',
        description: 'string',
        remote_badge_image_url: 'string',
        'credits_awarded?': 'number.integer',
        'allow_multiple_awards?': 'boolean',
      }),
    })['~standard'],
  },
  response: { '~standard': BadgeSchema['~standard'] },
})

export const getApiBadgesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BadgeSchema['~standard'] },
})

export const deleteApiBadgesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiBadgesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'badge?': type({
        'title?': 'string',
        'description?': 'string',
        'credits_awarded?': 'number.integer',
        'allow_multiple_awards?': 'boolean',
      }),
    })['~standard'],
  },
  response: { '~standard': BadgeSchema['~standard'] },
})

export const getApiBillboardCampaignsHandler = defineHandler({
  response: { '~standard': type(BillboardCampaignSchema).array()['~standard'] },
})

export const postApiBillboardCampaignsHandler = defineHandler({
  json: { '~standard': BillboardCampaignSchema['~standard'] },
  response: { '~standard': BillboardCampaignSchema['~standard'] },
})

export const getApiBillboardCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BillboardCampaignSchema['~standard'] },
})

export const putApiBillboardCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': BillboardCampaignSchema['~standard'] },
  response: { '~standard': BillboardCampaignSchema['~standard'] },
})

export const getApiBillboardsHandler = defineHandler({
  response: { '~standard': type(BillboardSchema).array()['~standard'] },
})

export const postApiBillboardsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBillboardsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const putApiBillboardsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiBillboardsIdUnpublishHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const postApiBillboardsPreviewHandler = defineHandler({
  json: {
    '~standard': type({
      'body_markdown?': type('string').describe('The text (in markdown or raw HTML) of the ad'),
      'minimized_body_markdown?': type('string | null').describe(
        'Optional minimized markdown copy',
      ),
      'placement_area?': type(
        type.enumerated(
          'sidebar_left',
          'sidebar_left_2',
          'sidebar_right',
          'sidebar_right_second',
          'sidebar_right_third',
          'feed_first',
          'feed_second',
          'feed_third',
          'home_hero',
          'footer',
          'page_fixed_bottom',
          'post_fixed_bottom',
          'post_body_bottom',
          'post_body_bottom_secondary',
          'post_sidebar',
          'post_sidebar_secondary',
          'post_comments',
          'post_comments_secondary',
          'post_comments_mid',
          'digest_first',
          'digest_second',
          'external_feed',
          'agent_post',
          'agent_page',
        ),
      ).or('null'),
      'render_mode?': "'forem_markdown' | 'raw'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'processed_html?': 'string | null',
      'minimized_processed_html?': 'string | null',
    })['~standard'],
  },
})

export const getApiCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'a_id?': 'string',
      'p_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CommentSchema).array()['~standard'] },
})

export const getApiCommentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiCommentsPreviewHandler = defineHandler({
  json: {
    '~standard': type({
      'body_markdown?': type('string').describe('The comment body in Markdown format'),
    })['~standard'],
  },
  response: { '~standard': type({ 'processed_html?': 'string' })['~standard'] },
})

export const getApiConceptsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'days?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ConceptSchema).array()['~standard'] },
})

export const getApiConceptsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'days?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConceptSchema['~standard'] },
})

export const patchApiConceptsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'concept?': type({
        'score?': 'number',
        'description?': 'string',
        'similarity_threshold?': 'number',
      }),
    })['~standard'],
  },
  response: { '~standard': ConceptSchema['~standard'] },
})

export const getApiConceptsIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'sort?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiAdminConceptsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ConceptSchema).array()['~standard'] },
})

export const postApiAdminConceptsHandler = defineHandler({
  json: {
    '~standard': type({
      'concept?': type({
        name: 'string',
        'description?': 'string',
        'parent_id?': 'number.integer | null',
        'similarity_threshold?': 'number',
        'score?': 'number',
      }),
    })['~standard'],
  },
  response: { '~standard': ConceptSchema['~standard'] },
})

export const getApiAdminConceptsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConceptSchema['~standard'] },
})

export const deleteApiAdminConceptsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiAdminConceptsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'concept?': type({
        'name?': 'string',
        'description?': 'string',
        'parent_id?': 'number.integer | null',
        'similarity_threshold?': 'number',
        'score?': 'number',
      }),
    })['~standard'],
  },
  response: { '~standard': ConceptSchema['~standard'] },
})

export const postApiAdminConceptsIdTriggerLookbackHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ days: 'number.integer' })['~standard'] },
})

export const getApiConceptsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'threshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'id?': 'number.integer',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string | null',
        'parent_id?': 'number.integer | null',
        'score?': 'number',
        'similarity_threshold?': 'number | null',
        'created_at?': 'string',
        'updated_at?': 'string',
        'distance?': 'number',
        'similarity?': 'number',
      }),
    ).array()['~standard'],
  },
})

export const getApiEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'type_of?': "'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'",
      'scope?': "'top_level'",
      'members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parent_event_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'child_event_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const postApiEventsHandler = defineHandler({
  json: { '~standard': EventInputSchema['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getApiEventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const deleteApiEventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiEventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EventInputSchema['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getApiEventsEventIdMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      event_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EventMembershipsResponseSchema['~standard'] },
})

export const postApiEventsEventIdMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      event_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EventMembershipInputSchema['~standard'] },
  response: { '~standard': EventMembershipSchema['~standard'] },
})

export const deleteApiEventsEventIdMembershipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      event_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiEventsEventIdMembershipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      event_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EventMembershipInputSchema['~standard'] },
  response: { '~standard': EventMembershipSchema['~standard'] },
})

export const patchApiFeedbackMessagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ 'feedback_message?': type({ status: 'string' }) })['~standard'] },
})

export const getApiFollowsTagsHandler = defineHandler({
  response: { '~standard': type(FollowedTagSchema).array()['~standard'] },
})

export const getApiFollowersUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'type_of?': type('string').describe('user_follower by default'),
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "The follower's user id",
        ),
        'name?': type('string').describe("The follower's name"),
        'path?': type('string').describe("A path to the follower's profile"),
        'profile_image?': type('string').describe('Profile image (640x640)'),
      }).describe('A follower'),
    ).array()['~standard'],
  },
})

export const postApiFollowsHandler = defineHandler({
  json: {
    '~standard': type({ 'user_ids?': 'number.integer[]', 'organization_ids?': 'number.integer[]' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'outcome?': 'string' })['~standard'] },
})

export const getApiHealthChecksAppHandler = defineHandler({
  header: { '~standard': type({ 'health-check-token?': 'string' })['~standard'] },
})

export const getApiHealthChecksDatabaseHandler = defineHandler({
  header: { '~standard': type({ 'health-check-token?': 'string' })['~standard'] },
})

export const getApiHealthChecksCacheHandler = defineHandler({
  header: { '~standard': type({ 'health-check-token?': 'string' })['~standard'] },
})

export const postApiImagesHandler = defineHandler({
  form: {
    '~standard': type({ image: type('File').describe('The image file to upload.') })['~standard'],
  },
  response: { '~standard': ImageUrlSchema['~standard'] },
})

export const postApiImagesGenerateHandler = defineHandler({
  json: {
    '~standard': type({
      prompt: type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('A description of the image to generate.'),
      'aspect_ratio?': type(
        "'1:1' | '2:3' | '3:2' | '3:4' | '4:3' | '4:5' | '5:4' | '9:16' | '16:9' | '21:9'",
      ).describe("Aspect ratio of the image. Defaults to this Forem's cover image shape."),
    })['~standard'],
  },
  response: { '~standard': ImageUrlSchema['~standard'] },
})

export const getApiInstanceHandler = defineHandler({})

export const getApiV1OpenapiJsonHandler = defineHandler({
  response: {
    '~standard': type({ openapi: 'string', info: type({}), paths: type({}) })['~standard'],
  },
})

export const getApiOrganizationsOrganizationIdArticleAnalyticsHandler = defineHandler({
  param: {
    '~standard': type({
      organization_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        id: 'number.integer',
        title: 'string',
        path: 'string',
        url: 'string',
        user_id: 'number.integer',
        organization_id: 'number.integer',
        published_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        page_views_count: 'number.integer',
        public_reactions_count: 'number.integer',
        comments_count: 'number.integer',
        'daily?': type(
          type({
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            page_views: 'number.integer',
            comments: 'number.integer',
            reactions: type({
              total: 'number.integer',
              like: 'number.integer',
              readinglist: 'number.integer',
              unicorn: 'number.integer',
              exploding_head: 'number.integer',
              raised_hands: 'number.integer',
              fire: 'number.integer',
            }),
          }),
        )
          .array()
          .describe('Present only when start and end are given.'),
      }),
    ).array()['~standard'],
  },
})

export const getApiOrganizationsOrganizationIdArticleReactionsHandler = defineHandler({
  param: {
    '~standard': type({
      organization_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'article_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        article_id: 'number.integer',
        category: 'string',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        user: type({
          user_id: 'number.integer',
          username: 'string',
          name: 'string',
          github_username: 'string | null',
          twitter_username: 'string | null',
        }),
      }),
    ).array()['~standard'],
  },
})

export const getApiOrganizationsUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiOrganizationsOrganizationIdOrUsernameUsersHandler = defineHandler({
  param: { '~standard': type({ organization_id_or_username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getApiOrganizationsOrganizationIdOrUsernameListingsHandler = defineHandler({
  param: { '~standard': type({ organization_id_or_username: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getApiOrganizationsOrganizationIdOrUsernameArticlesHandler = defineHandler({
  param: { '~standard': type({ organization_id_or_username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiOrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(OrganizationSchema).array()['~standard'] },
})

export const postApiOrganizationsHandler = defineHandler({
  json: { '~standard': OrganizationSchema['~standard'] },
})

export const getApiOrganizationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiOrganizationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': OrganizationSchema['~standard'] },
})

export const deleteApiOrganizationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const getApiPagesHandler = defineHandler({
  query: {
    '~standard': type({
      'organization_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'event_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'kind?': "'embed'",
    })['~standard'],
  },
  response: { '~standard': type(PageSchema).array()['~standard'] },
})

export const postApiPagesHandler = defineHandler({
  json: {
    '~standard': type({
      'title?': type('string').describe('Title of the page'),
      'slug?': type('string').describe(
        'Used to link to this page in URLs, must be unique and URL-safe',
      ),
      'description?': type('string').describe(
        'For internal use, helps similar pages from one another',
      ),
      'body_markdown?': type('string').describe(
        'The text (in markdown) of the page (required unless the template is embed_html)',
      ),
      'body_html?': type('string').describe(
        'For embed_html organization pages, the HTML document (required for them)',
      ),
      'slug_suffix?': type('string').describe(
        'For organization pages, the part of the slug after the organization prefix',
      ),
      'body_json?': type('string').describe('For JSON pages, the JSON body'),
      'is_top_level_path?': type('boolean').describe(
        "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      ),
      'organization_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the organization the page belongs to'),
      'event_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the event the page belongs to'),
      'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Display order position for organization pages',
      ),
      'show_in_navigation?': type('boolean').describe(
        'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
      ),
      'template?': type(
        "'contained' | 'full_within_layout' | 'nav_bar_included' | 'json' | 'css' | 'txt' | 'embed_html'",
      ).describe('Controls what kind of layout the page is rendered in'),
    })['~standard'],
  },
})

export const getApiPagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': PageSchema['~standard'] },
})

export const putApiPagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': PageSchema['~standard'] },
  response: { '~standard': PageSchema['~standard'] },
})

export const deleteApiPagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': PageSchema['~standard'] },
})

export const postApiPagesPreviewHandler = defineHandler({
  json: {
    '~standard': type({
      'body_markdown?': type('string').describe('The text (in markdown) of the page'),
      'body_html?': type('string | null').describe(
        'Raw HTML for site admin pages when body_markdown is omitted',
      ),
      'organization_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe(
          'The ID of the organization the page belongs to, if previewing an organization page',
        ),
    })['~standard'],
  },
  response: { '~standard': type({ 'processed_html?': 'string' })['~standard'] },
})

export const getApiPodcastEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PodcastEpisodeIndexSchema).array()['~standard'] },
})

export const getApiProfileImagesUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiReactionsToggleHandler = defineHandler({
  query: {
    '~standard': type({
      category: "'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'",
      reactable_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      reactable_type: "'Comment' | 'Article' | 'User'",
    })['~standard'],
  },
})

export const postApiReactionsHandler = defineHandler({
  query: {
    '~standard': type({
      category: "'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'",
      reactable_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      reactable_type: "'Comment' | 'Article' | 'User'",
    })['~standard'],
  },
})

export const getApiReadinglistHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const getApiRecommendedArticlesListsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RecommendedArticlesListSchema).array()['~standard'] },
})

export const postApiRecommendedArticlesListsHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': 'string',
      placement_area: 'string',
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      user_id: 'number.integer',
      'article_ids?': 'number.integer[]',
    })['~standard'],
  },
  response: { '~standard': RecommendedArticlesListSchema['~standard'] },
})

export const getApiRecommendedArticlesListsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RecommendedArticlesListSchema['~standard'] },
})

export const patchApiRecommendedArticlesListsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': 'string',
      'placement_area?': 'string',
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user_id?': 'number.integer',
      'article_ids?': 'number.integer[]',
    })['~standard'],
  },
  response: { '~standard': RecommendedArticlesListSchema['~standard'] },
})

export const getApiRelatedArticlesHandler = defineHandler({
  query: {
    '~standard': type({
      organization_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mode?': "'keyword' | 'hybrid'",
      q: type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
      'sort?': "'recent' | 'relevance'",
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(ArticleIndexSchema).and(
        type({
          discovery_match: type("'keyword' | 'semantic'").array(),
          'discovery_rank?': type('number').describe(
            'Relevance score, comparable within one response only.',
          ),
        }),
      ),
    ).array()['~standard'],
  },
})

export const getApiAdminRequestRedirectsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(RequestRedirectSchema).array()['~standard'] },
})

export const postApiAdminRequestRedirectsHandler = defineHandler({
  json: {
    '~standard': type({
      'request_redirect?': type({
        original_url: 'string',
        destination_url: 'string',
        request_domain: 'string',
      }),
    })['~standard'],
  },
  response: { '~standard': RequestRedirectSchema['~standard'] },
})

export const getApiAdminRequestRedirectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RequestRedirectSchema['~standard'] },
})

export const deleteApiAdminRequestRedirectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiAdminRequestRedirectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'request_redirect?': type({
        'original_url?': 'string',
        'destination_url?': 'string',
        'request_domain?': 'string',
      }),
    })['~standard'],
  },
  response: { '~standard': RequestRedirectSchema['~standard'] },
})

export const getApiSubforemsHandler = defineHandler({
  response: { '~standard': type(SubforemSchema).array()['~standard'] },
})

export const getApiSurveysHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SurveySchema).array()['~standard'] },
})

export const postApiSurveysHandler = defineHandler({
  json: { '~standard': SurveyInputSchema['~standard'] },
  response: { '~standard': SurveyWithPollsSchema['~standard'] },
})

export const getApiSurveysIdOrSlugHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  response: { '~standard': SurveyWithPollsSchema['~standard'] },
})

export const deleteApiSurveysIdOrSlugHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
})

export const patchApiSurveysIdOrSlugHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  json: { '~standard': SurveyInputSchema['~standard'] },
  response: { '~standard': SurveyWithPollsSchema['~standard'] },
})

export const getApiSurveysIdOrSlugPollVotesHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PollVoteSchema).array()['~standard'] },
})

export const getApiSurveysIdOrSlugPollTextResponsesHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PollTextResponseSchema).array()['~standard'] },
})

export const getApiTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const postApiTagsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'pretty_name?': 'string | null',
      'short_summary?': 'string | null',
      'wiki_body_markdown?': 'string | null',
      'supported?': 'boolean',
      'bg_color_hex?': 'string | null',
      'text_color_hex?': 'string | null',
      'context_note_instructions?': 'string | null',
    })['~standard'],
  },
  response: { '~standard': ExtendedTagSchema['~standard'] },
})

export const getApiTagsSupportedHandler = defineHandler({
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const putApiTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'pretty_name?': 'string | null',
      'short_summary?': 'string | null',
      'wiki_body_markdown?': 'string | null',
      'supported?': 'boolean',
      'bg_color_hex?': 'string | null',
      'text_color_hex?': 'string | null',
      'context_note_instructions?': 'string | null',
    })['~standard'],
  },
  response: { '~standard': ExtendedTagSchema['~standard'] },
})

export const postApiTagsIdModeratorsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'user_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'username?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      tag_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tag_name: 'string',
      user_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      username: 'string',
    })['~standard'],
  },
})

export const deleteApiTagsIdModeratorsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'user_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'username?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      tag_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tag_name: 'string',
      user_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      username: 'string',
    })['~standard'],
  },
})

export const getApiTrendsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(TrendSchema).array()['~standard'] },
})

export const getApiTrendsIdOrSlugHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiTrendsTrendIdOrSlugArticlesHandler = defineHandler({
  param: { '~standard': type({ trend_id_or_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleIndexSchema).array()['~standard'] },
})

export const putApiUsersIdSuspendHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const putApiUsersIdLimitedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const deleteApiUsersIdLimitedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const putApiUsersIdSpamHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const deleteApiUsersIdSpamHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const putApiUsersIdTrustedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const deleteApiUsersIdTrustedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const putApiUsersIdBaseSubscriberHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const deleteApiUsersIdBaseSubscriberHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const getApiUsersMeHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiUsersSearchHandler = defineHandler({
  query: { '~standard': type({ email: 'string' })['~standard'] },
  response: { '~standard': ExtendedUserSchema['~standard'] },
})

export const putApiUsersIdUnpublishHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const getApiAdminUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'email?': 'string',
      'username?': 'string',
    })['~standard'],
  },
})

export const postApiAdminUsersHandler = defineHandler({
  json: { '~standard': UserInviteParamSchema['~standard'] },
})

export const getApiAdminUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiAdminUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': 'string',
      'username?': 'string',
      'summary?': 'string',
      'location?': 'string',
      'website_url?': 'string',
    })['~standard'],
  },
})

export const putApiAdminUsersIdEmailHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ email: 'string' })['~standard'] },
})

export const putApiAdminUsersIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ status: 'string', 'note?': 'string' })['~standard'] },
})

export const putApiAdminUsersIdNotificationSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      notification_setting: type({
        'email_newsletter?': 'boolean',
        'email_digest_periodic?': 'boolean',
        'email_comment_notifications?': 'boolean',
        'email_follower_notifications?': 'boolean',
        'email_mention_notifications?': 'boolean',
        'email_unread_notifications?': 'boolean',
        'email_badge_notifications?': 'boolean',
      }),
    })['~standard'],
  },
})

export const postApiAdminUsersIdMergeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ merge_user_id: 'number.integer' })['~standard'] },
})

export const getApiAdminUsersUserIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postApiAdminUsersUserIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ content: 'string', 'reason?': 'string' })['~standard'] },
})

export const getApiAdminUsersUserIdIdentitiesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postApiAdminUsersUserIdIdentitiesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ provider: 'string', uid: 'string', 'username?': 'string' })['~standard'],
  },
})

export const deleteApiAdminUsersUserIdIdentitiesIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postApiAdminUsersIdentitiesBulkHandler = defineHandler({
  json: {
    '~standard': type({
      provider: 'string',
      identities: type(
        type({
          user_id: 'number.integer',
          uid: type('string').describe(
            'Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApiVideosHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': type(VideoArticleSchema).array()['~standard'] },
})
