import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ImageUrlSchema = v.pipe(
  v.object({ url: v.pipe(v.string(), v.url()) }),
  v.description(
    "An image hosted by this Forem, usable in body_markdown or as an article's main_image",
  ),
)

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const ArticleFlareTagSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      bg_color_hex: v.pipe(v.nullable(v.string()), v.description('Background color (hexadecimal)')),
      text_color_hex: v.pipe(v.nullable(v.string()), v.description('Text color (hexadecimal)')),
    }),
  ),
  v.description('Flare tag of the article'),
)

export type ArticleFlareTag = v.InferOutput<typeof ArticleFlareTagSchema>

export const SharedUserSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      username: v.string(),
      twitter_username: v.nullable(v.string()),
      github_username: v.nullable(v.string()),
      website_url: v.nullable(v.pipe(v.string(), v.url())),
      profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
      profile_image_90: v.pipe(v.string(), v.description('Profile image (90x90)')),
    }),
  ),
  v.description('The resource creator'),
)

export type SharedUser = v.InferOutput<typeof SharedUserSchema>

export const SharedOrganizationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      username: v.string(),
      slug: v.string(),
      profile_image: v.pipe(v.pipe(v.string(), v.url()), v.description('Profile image (640x640)')),
      profile_image_90: v.pipe(v.pipe(v.string(), v.url()), v.description('Profile image (90x90)')),
    }),
  ),
  v.description('The organization the resource belongs to'),
)

export type SharedOrganization = v.InferOutput<typeof SharedOrganizationSchema>

export const ArticleIndexSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type_of: v.string(),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.string(),
      description: v.string(),
      cover_image: v.nullable(v.pipe(v.string(), v.url())),
      readable_publish_date: v.string(),
      social_image: v.pipe(v.string(), v.url()),
      tag_list: v.array(v.string()),
      tags: v.string(),
      slug: v.string(),
      path: v.string(),
      url: v.pipe(v.string(), v.url()),
      canonical_url: v.pipe(v.string(), v.url()),
      positive_reactions_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      public_reactions_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      edited_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      crossposted_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      published_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_comment_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      published_timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Crossposting or published date time'),
      ),
      reading_time_minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Reading time, in minutes'),
      ),
      ai_disclosure_level: v.optional(
        v.pipe(
          v.picklist(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']),
          v.description('Level of AI tooling usage disclosure'),
        ),
      ),
      ai_disclosure_label: v.optional(
        v.pipe(v.string(), v.description('Human-readable label of AI disclosure')),
      ),
      user: SharedUserSchema,
      flare_tag: v.optional(ArticleFlareTagSchema),
      organization: v.optional(SharedOrganizationSchema),
    }),
    v.check((input) => ['comments_count'].every((key) => Object.hasOwn(input, key))),
  ),
  v.description('Representation of an article or post returned in a list'),
)

export type ArticleIndex = v.InferOutput<typeof ArticleIndexSchema>

export const VideoArticleSchema = v.pipe(
  v.partial(
    v.object({
      type_of: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      path: v.string(),
      cloudinary_video_url: v.string(),
      title: v.string(),
      user_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      video_duration_in_minutes: v.string(),
      video_source_url: v.string(),
      user: v.pipe(
        v.partial(v.object({ name: v.string() })),
        v.description('Author of the article'),
      ),
    }),
  ),
  v.description('Representation of an Article with video'),
)

export type VideoArticle = v.InferOutput<typeof VideoArticleSchema>

export const ArticleSchema = v.pipe(
  v.partial(
    v.object({
      article: v.object({
        title: v.optional(v.string()),
        body_markdown: v.optional(v.string()),
        published: v.optional(v.boolean(), false),
        series: v.optional(v.nullable(v.string())),
        main_image: v.optional(v.nullable(v.string())),
        canonical_url: v.optional(v.nullable(v.string())),
        description: v.optional(v.string()),
        tags: v.optional(
          v.pipe(v.array(v.string()), v.description('Up to 4 tags, as an array of strings')),
        ),
        organization_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ai_disclosure_level: v.optional(
          v.pipe(
            v.picklist(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']),
            v.description('Level of AI tooling usage disclosure'),
          ),
        ),
      }),
    }),
  ),
  v.description('Representation of an Article to be created/updated'),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      type_of: v.string(),
      username: v.string(),
      name: v.string(),
      summary: v.string(),
      twitter_username: v.string(),
      github_username: v.string(),
      url: v.string(),
      location: v.string(),
      joined_at: v.string(),
      tech_stack: v.string(),
      tag_line: v.nullable(v.string()),
      story: v.nullable(v.string()),
    }),
  ),
  v.description('Representation of an Organization'),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const FollowedTagSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Tag id'),
    ),
    name: v.string(),
    points: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.description('Representation of a followed tag'),
)

export type FollowedTag = v.InferOutput<typeof FollowedTagSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Tag id'),
      ),
      name: v.string(),
      bg_color_hex: v.nullable(v.string()),
      text_color_hex: v.nullable(v.string()),
      short_summary: v.nullable(v.string()),
    }),
  ),
  v.description('Representation of a tag'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ExtendedTagSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Tag id'),
    ),
    name: v.string(),
    pretty_name: v.nullable(v.string()),
    short_summary: v.nullable(v.string()),
    supported: v.boolean(),
    wiki_body_markdown: v.nullable(v.string()),
    context_note_instructions: v.nullable(v.string()),
    bg_color_hex: v.nullable(v.string()),
    text_color_hex: v.nullable(v.string()),
  }),
  v.description('Representation of a tag with its editable fields, returned when a tag is updated'),
)

export type ExtendedTag = v.InferOutput<typeof ExtendedTagSchema>

export const PageSchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description('Title of the page')),
    slug: v.pipe(
      v.string(),
      v.description('Used to link to this page in URLs, must be unique and URL-safe'),
    ),
    description: v.pipe(
      v.string(),
      v.description('For internal use, helps similar pages from one another'),
    ),
    body_markdown: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The text (in markdown) of the ad (required)')),
    ),
    body_json: v.optional(
      v.pipe(v.nullable(v.string()), v.description('For JSON pages, the JSON body')),
    ),
    body_html: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Raw HTML. For embed_html organization pages, the sandboxed HTML document'),
      ),
    ),
    is_top_level_path: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        ),
      ),
    ),
    social_image: v.optional(v.nullable(v.object({}))),
    organization_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ID of the organization the page belongs to, if any'),
      ),
    ),
    event_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ID of the event the page belongs to, if any'),
      ),
    ),
    position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Display order position for organization pages'),
      ),
    ),
    show_in_navigation: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
      ),
    ),
    template: v.pipe(
      v.optional(
        v.picklist([
          'contained',
          'full_within_layout',
          'nav_bar_included',
          'json',
          'css',
          'txt',
          'embed_html',
        ]),
        'contained',
      ),
      v.description('Controls what kind of layout the page is rendered in'),
    ),
  }),
  v.description('Representation of a page object'),
)

export type Page = v.InferOutput<typeof PageSchema>

export const SharedPodcastSchema = v.pipe(
  v.partial(
    v.object({
      title: v.string(),
      slug: v.string(),
      image_url: v.pipe(v.pipe(v.string(), v.url()), v.description('Podcast image url')),
    }),
  ),
  v.description('The podcast that the resource belongs to'),
)

export type SharedPodcast = v.InferOutput<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = v.pipe(
  v.object({
    type_of: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    class_name: v.string(),
    path: v.string(),
    title: v.string(),
    image_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Podcast episode image url or podcast image url'),
    ),
    podcast: SharedPodcastSchema,
  }),
  v.description('Representation of a podcast episode returned in a list'),
)

export type PodcastEpisodeIndex = v.InferOutput<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = v.pipe(
  v.partial(
    v.object({
      type_of: v.pipe(v.string(), v.description('Return profile_image')),
      image_of: v.pipe(
        v.string(),
        v.description('Determines the type of the profile image owner (user or organization)'),
      ),
      profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
      profile_image_90: v.pipe(v.string(), v.description('Profile image (90x90)')),
    }),
  ),
  v.description('A profile image object'),
)

export type ProfileImage = v.InferOutput<typeof ProfileImageSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      type_of: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
      name: v.string(),
      summary: v.nullable(v.string()),
      twitter_username: v.string(),
      github_username: v.string(),
      website_url: v.nullable(v.string()),
      location: v.nullable(v.string()),
      joined_at: v.string(),
      profile_image: v.string(),
    }),
  ),
  v.description('The representation of a user returned in a list'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ExtendedUserSchema = v.pipe(
  v.partial(
    v.object({
      type_of: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
      name: v.string(),
      summary: v.nullable(v.string()),
      twitter_username: v.string(),
      github_username: v.string(),
      email: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Email (requires authentication and if user allows displaying email on their profile) or nil',
        ),
      ),
      website_url: v.nullable(v.string()),
      location: v.nullable(v.string()),
      joined_at: v.string(),
      profile_image: v.string(),
      badge_ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('ids of the badges awarded to the user'),
      ),
    }),
  ),
  v.description('The representation of a user'),
)

export type ExtendedUser = v.InferOutput<typeof ExtendedUserSchema>

export const MyUserSchema = v.pipe(
  v.partial(
    v.object({
      type_of: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
      name: v.string(),
      summary: v.nullable(v.string()),
      twitter_username: v.string(),
      github_username: v.string(),
      email: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Authenticated user's own email address, always returned regardless of display_email_on_profile setting",
        ),
      ),
      website_url: v.nullable(v.string()),
      location: v.nullable(v.string()),
      joined_at: v.string(),
      profile_image: v.string(),
      badge_ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('ids of the badges awarded to the user'),
      ),
      followers_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('The representation of a user when accessed by themselves'),
)

export type MyUser = v.InferOutput<typeof MyUserSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      type_of: v.string(),
      id_code: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      image_url: v.pipe(v.pipe(v.string(), v.url()), v.description('Podcast image url')),
      ai_disclosure_level: v.pipe(
        v.picklist(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']),
        v.description('Level of AI tooling usage disclosure'),
      ),
      ai_disclosure_label: v.pipe(
        v.string(),
        v.description('Human-readable label of AI disclosure'),
      ),
    }),
  ),
  v.description('A Comment on an Article or Podcast Episode'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const UserInviteParamSchema = v.pipe(
  v.partial(v.object({ email: v.string(), name: v.nullable(v.string()) })),
  v.description('User invite parameters'),
)

export type UserInviteParam = v.InferOutput<typeof UserInviteParamSchema>

export const BillboardSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the Billboard')),
    ),
    name: v.pipe(
      v.string(),
      v.description('For internal use, helps distinguish ads from one another'),
    ),
    body_markdown: v.pipe(v.string(), v.description('The text (in markdown) of the ad (required)')),
    approved: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Ad must be both published and approved to be in rotation'),
      ),
    ),
    published: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Ad must be both published and approved to be in rotation'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.',
        ),
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Identifies the organization to which the ad belongs'),
      ),
    ),
    creator_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Identifies the user who created the ad.'),
      ),
    ),
    placement_area: v.pipe(
      v.picklist([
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
      ]),
      v.description('Identifies which area of site layout the ad can appear in'),
    ),
    tag_list: v.optional(
      v.pipe(
        v.string(),
        v.description('Tags on which this ad can be displayed (blank is all/any tags)'),
      ),
    ),
    exclude_article_ids: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs',
        ),
      ),
    ),
    audience_segment_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Specifies a specific audience segment who will see this billboard'),
      ),
    ),
    audience_segment_type: v.optional(
      v.pipe(
        v.picklist([
          'manual',
          'trusted',
          'posted',
          'no_posts_yet',
          'dark_theme',
          'light_theme',
          'no_experience',
          'experience1',
          'experience2',
          'experience3',
          'experience4',
          'experience5',
        ]),
        v.description(
          'Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)',
        ),
      ),
    ),
    target_geolocations: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)',
        ),
      ),
    ),
    display_to: v.pipe(
      v.optional(v.picklist(['all', 'logged_in', 'logged_out']), 'all'),
      v.description('Potentially limits visitors to whom the ad is visible'),
    ),
    render_mode: v.pipe(
      v.optional(v.picklist(['forem_markdown', 'raw']), 'forem_markdown'),
      v.description('Controls whether body_markdown is rendered as Forem Markdown or raw HTML'),
    ),
    isolate_content: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox',
      ),
    ),
    type_of: v.pipe(
      v.optional(v.picklist(['in_house', 'community', 'external']), 'in_house'),
      v.description(
        "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
      ),
    ),
  }),
  v.description('Billboard, aka Widget, ex. Display Ad'),
)

export type Billboard = v.InferOutput<typeof BillboardSchema>

export const BillboardCampaignSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the BillboardCampaign')),
    ),
    name: v.pipe(v.string(), v.description('The campaign name (required)')),
    organization_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Optional organization that owns the campaign'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the campaign expires and its billboards are taken down'),
      ),
    ),
    max_impressions_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("Total impression cap across the campaign's billboards (0 means no cap)"),
      ),
    ),
    max_clicks_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("Total click cap across the campaign's billboards (0 means no cap)"),
      ),
    ),
    ideal_daily_impressions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Target daily impressions for automated 10-minute titration (0 disables pacing)',
        ),
      ),
    ),
    delivery_throttle_rate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description(
    'Groups billboards that share delivery caps, an end date, and ideal daily impression pacing',
  ),
)

export type BillboardCampaign = v.InferOutput<typeof BillboardCampaignSchema>

export const SegmentSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the segment'))),
    type_of: v.pipe(
      v.optional(v.literal('manual'), 'manual'),
      v.description('Marks the segment as manually managed (other types are internal)'),
    ),
    user_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current number of users in the segment'),
      ),
    ),
  }),
  v.description('A manually managed audience segment'),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const SegmentUserIdsSchema = v.partial(
  v.object({ user_ids: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(10000)) }),
)

export type SegmentUserIds = v.InferOutput<typeof SegmentUserIdsSchema>

export const AgentSessionIndexSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    slug: v.string(),
    title: v.string(),
    tool_name: v.pipe(
      v.string(),
      v.description('Tool that produced the session (e.g. claude_code, codex)'),
    ),
    total_messages: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    published: v.boolean(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    url: v.pipe(v.string(), v.url()),
  }),
  v.description('Representation of an agent session returned in a list or after creation'),
)

export type AgentSessionIndex = v.InferOutput<typeof AgentSessionIndexSchema>

export const AgentSessionShowSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    slug: v.string(),
    title: v.string(),
    tool_name: v.pipe(
      v.string(),
      v.description('Tool that produced the session (e.g. claude_code, codex)'),
    ),
    total_messages: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    curated_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of curated messages selected for display'),
    ),
    published: v.boolean(),
    metadata: v.optional(
      v.pipe(v.nullable(v.object({})), v.description('Session metadata (tool-specific)')),
    ),
    messages: v.pipe(
      v.array(v.object({})),
      v.description('All normalized messages in the session'),
    ),
    slices: v.pipe(v.array(v.object({})), v.description('Named slices grouping message ranges')),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    url: v.pipe(v.string(), v.url()),
  }),
  v.description('Full representation of an agent session including messages and curation data'),
)

export type AgentSessionShow = v.InferOutput<typeof AgentSessionShowSchema>

export const PollOptionSchema = v.pipe(
  v.object({
    type_of: v.pipe(v.literal('poll_option'), v.description('Resource discriminator')),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    markdown: v.pipe(v.nullable(v.string()), v.description('Option text in markdown')),
    processed_html: v.pipe(v.nullable(v.string()), v.description('Option text rendered as HTML')),
    position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Display order within the poll'),
    ),
    poll_votes_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of votes for this option'),
    ),
    supplementary_text: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Additional descriptive text for the option')),
    ),
  }),
  v.description('A single option within a poll'),
)

export type PollOption = v.InferOutput<typeof PollOptionSchema>

export const PollSchema = v.pipe(
  v.object({
    type_of: v.pipe(v.literal('poll'), v.description('Resource discriminator')),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    prompt_markdown: v.pipe(v.nullable(v.string()), v.description('Question text in markdown')),
    prompt_html: v.pipe(v.nullable(v.string()), v.description('Question text rendered as HTML')),
    poll_type_of: v.pipe(
      v.picklist(['single_choice', 'multiple_choice', 'scale', 'text_input']),
      v.description('Poll question type: single_choice, multiple_choice, scale, or text_input'),
    ),
    position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Display order within the survey'),
    ),
    poll_votes_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of votes across all options'),
    ),
    poll_skips_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of users who skipped this poll'),
    ),
    poll_options_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of options in this poll'),
    ),
    scale_min: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Minimum value for scale polls'),
      ),
    ),
    scale_max: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Maximum value for scale polls'),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    poll_options: v.pipe(
      v.array(PollOptionSchema),
      v.description('The available options for this poll'),
    ),
  }),
  v.description('A poll (question) belonging to a survey or article'),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const SurveySchema = v.pipe(
  v.object({
    type_of: v.pipe(v.literal('survey'), v.description('Resource discriminator')),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    title: v.string(),
    slug: v.string(),
    survey_type_of: v.pipe(
      v.picklist(['community_pulse', 'industry', 'fun', 'beta_testing']),
      v.description('Survey category'),
    ),
    active: v.optional(
      v.pipe(v.nullable(v.boolean()), v.description('Whether the survey is currently active')),
    ),
    display_title: v.pipe(v.boolean(), v.description('Whether to show the title to respondents')),
    allow_resubmission: v.pipe(
      v.boolean(),
      v.description('Whether users can submit multiple times'),
    ),
    daily_email_distributions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Daily email distributions count'),
      ),
    ),
    extra_email_context_paragraph: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional context paragraph for emails')),
    ),
    target_response_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Target response count'),
      ),
    ),
    target_completion_date: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Target completion date in the future'),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a survey'),
)

export type Survey = v.InferOutput<typeof SurveySchema>

export const SurveyWithPollsSchema = v.pipe(
  v.intersect([
    SurveySchema,
    v.object({
      polls: v.pipe(
        v.array(PollSchema),
        v.description('All polls in the survey, ordered by position'),
      ),
    }),
  ]),
  v.description('Representation of a survey including its polls and poll options'),
)

export type SurveyWithPolls = v.InferOutput<typeof SurveyWithPollsSchema>

export const SurveyInputSchema = v.pipe(
  v.object({
    survey: v.partial(
      v.object({
        title: v.pipe(v.string(), v.description('Title of the survey')),
        survey_type_of: v.pipe(
          v.picklist(['community_pulse', 'industry', 'fun', 'beta_testing']),
          v.description('Survey category'),
        ),
        type_of: v.pipe(
          v.picklist(['community_pulse', 'industry', 'fun', 'beta_testing']),
          v.description('Survey category (alias of survey_type_of)'),
        ),
        active: v.pipe(v.boolean(), v.description('Whether the survey is active')),
        display_title: v.pipe(
          v.boolean(),
          v.description('Whether to show the title to respondents'),
        ),
        allow_resubmission: v.pipe(
          v.boolean(),
          v.description('Whether users can submit multiple times'),
        ),
        daily_email_distributions: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Daily email distributions count'),
        ),
        extra_email_context_paragraph: v.pipe(
          v.nullable(v.string()),
          v.description('Optional context paragraph for emails'),
        ),
        target_response_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Target response count'),
        ),
        target_completion_date: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Target completion date in the future'),
        ),
        polls: v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('ID of the poll to update, omit for new polls'),
              ),
              prompt_markdown: v.pipe(v.string(), v.description('Question text in markdown')),
              poll_type_of: v.pipe(
                v.picklist(['single_choice', 'multiple_choice', 'scale', 'text_input']),
                v.description('Poll type'),
              ),
              type_of: v.pipe(
                v.picklist(['single_choice', 'multiple_choice', 'scale', 'text_input']),
                v.description('Poll type (alias of poll_type_of)'),
              ),
              position: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Display order within survey'),
              ),
              scale_min: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Minimum value for scale polls'),
              ),
              scale_max: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Maximum value for scale polls'),
              ),
              _destroy: v.pipe(v.boolean(), v.description('Set to true to destroy this poll')),
              poll_options: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('ID of the option to update, omit for new options'),
                    ),
                    markdown: v.pipe(v.string(), v.description('Option markdown text')),
                    supplementary_text: v.pipe(
                      v.string(),
                      v.description('Optional supplementary text'),
                    ),
                    position: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Display order within poll'),
                    ),
                    _destroy: v.pipe(
                      v.boolean(),
                      v.description('Set to true to destroy this option'),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
  v.description('Parameters for creating or updating a survey'),
)

export type SurveyInput = v.InferOutput<typeof SurveyInputSchema>

export const PollVoteSchema = v.pipe(
  v.object({
    type_of: v.pipe(v.literal('poll_vote'), v.description('Resource discriminator')),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    poll_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    poll_option_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_email: v.pipe(v.string(), v.email()),
    session_start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a single poll vote cast by a user'),
)

export type PollVote = v.InferOutput<typeof PollVoteSchema>

export const PollTextResponseSchema = v.pipe(
  v.object({
    type_of: v.pipe(v.literal('poll_text_response'), v.description('Resource discriminator')),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    poll_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_email: v.pipe(v.string(), v.email()),
    text_content: v.string(),
    session_start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a free-text response to a text-input poll'),
)

export type PollTextResponse = v.InferOutput<typeof PollTextResponseSchema>

export const TrendSchema = v.pipe(
  v.object({
    type_of: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.nullable(v.string())),
    key_questions: v.array(v.string()),
    score: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    articles_count: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    cover_image: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    first_observed_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_observed_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a trend'),
)

export type Trend = v.InferOutput<typeof TrendSchema>

export const ConceptDailyMetricSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    articles_count: v.pipe(v.number(), v.integer()),
    comments_count: v.pipe(v.number(), v.integer()),
    page_views: v.pipe(v.number(), v.integer()),
    reactions_count: v.pipe(v.number(), v.integer()),
    popularity_score: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.description('Representation of daily metrics for a concept'),
)

export type ConceptDailyMetric = v.InferOutput<typeof ConceptDailyMetricSchema>

export const ConceptSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.nullable(v.string())),
    parent_id: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    score: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    similarity_threshold: v.optional(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    daily_metrics: v.optional(v.array(ConceptDailyMetricSchema)),
    top_articles: v.optional(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            title: v.string(),
            slug: v.string(),
            score: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            published_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
    ),
  }),
  v.description('Representation of a concept'),
)

export type Concept = v.InferOutput<typeof ConceptSchema>

export const RequestRedirectSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    original_url: v.string(),
    destination_url: v.string(),
    request_domain: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a request redirect'),
)

export type RequestRedirect = v.InferOutput<typeof RequestRedirectSchema>

export const BadgeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    title: v.string(),
    slug: v.string(),
    description: v.string(),
    badge_image: v.optional(v.nullable(v.partial(v.object({ url: v.string() })))),
    credits_awarded: v.optional(v.pipe(v.number(), v.integer())),
    allow_multiple_awards: v.optional(v.boolean()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a badge'),
)

export type Badge = v.InferOutput<typeof BadgeSchema>

export const BadgeAchievementSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    badge_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    rewarding_context_message_markdown: v.optional(v.nullable(v.string())),
    include_default_description: v.optional(v.boolean()),
    metadata: v.optional(
      v.pipe(v.looseObject({}), v.description('Key/value data supplied for context')),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a badge achievement'),
)

export type BadgeAchievement = v.InferOutput<typeof BadgeAchievementSchema>

export const RecommendedArticlesListSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    placement_area: v.string(),
    expires_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    article_ids: v.array(v.pipe(v.number(), v.integer())),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of a recommended articles list'),
)

export type RecommendedArticlesList = v.InferOutput<typeof RecommendedArticlesListSchema>

export const SubforemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    domain: v.string(),
    root: v.boolean(),
    name: v.string(),
    description: v.string(),
    logo_image_url: v.string(),
    cover_image_url: v.string(),
  }),
  v.description('Representation of a subforem'),
)

export type Subforem = v.InferOutput<typeof SubforemSchema>

export const EventSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    membership_id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    title: v.string(),
    event_name_slug: v.string(),
    event_variation_slug: v.string(),
    path: v.string(),
    description: v.optional(v.nullable(v.string())),
    type_of: v.picklist(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    published: v.boolean(),
    primary_stream_url: v.optional(v.nullable(v.string())),
    bg_color_hex: v.optional(v.nullable(v.string())),
    cover_image_url: v.optional(v.nullable(v.string())),
    banner_image_url: v.optional(v.nullable(v.string())),
    status: v.picklist(['live', 'upcoming', 'ended']),
    position: v.optional(v.pipe(v.number(), v.integer())),
    role: v.optional(v.nullable(v.string())),
    featured: v.optional(v.boolean()),
  }),
  v.description('Compact event summary with hierarchy membership metadata'),
)

export type EventSummary = v.InferOutput<typeof EventSummarySchema>

export const EventScheduleSummarySchema = v.pipe(
  v.object({
    hero_state: v.picklist(['live', 'upcoming', 'past', 'empty']),
    hero_sub_event: v.optional(v.nullable(EventSummarySchema)),
    live_count: v.pipe(v.number(), v.integer()),
    upcoming_count: v.pipe(v.number(), v.integer()),
    past_count: v.pipe(v.number(), v.integer()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
  v.description('Live and upcoming sub-event schedule summary for a parent event'),
)

export type EventScheduleSummary = v.InferOutput<typeof EventScheduleSummarySchema>

export const EventMembershipSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    parent_event_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    child_event_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    position: v.pipe(v.number(), v.integer()),
    role: v.optional(v.nullable(v.string())),
    featured: v.boolean(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    child_event: v.optional(
      v.nullable(
        v.partial(
          v.object({
            id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            title: v.string(),
            event_name_slug: v.string(),
            event_variation_slug: v.string(),
            path: v.string(),
            description: v.nullable(v.string()),
            type_of: v.picklist([
              'live_stream',
              'takeover',
              'other',
              'challenge',
              'meetup',
              'conference',
            ]),
            start_time: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            end_time: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            published: v.boolean(),
            primary_stream_url: v.nullable(v.string()),
            bg_color_hex: v.nullable(v.string()),
            cover_image_url: v.nullable(v.string()),
            banner_image_url: v.nullable(v.string()),
            status: v.picklist(['live', 'upcoming', 'ended']),
          }),
        ),
      ),
    ),
  }),
  v.description('Many-to-many parent/child relationship between two events'),
)

export type EventMembership = v.InferOutput<typeof EventMembershipSchema>

export const EventMembershipInputSchema = v.pipe(
  v.object({
    event_membership: v.object({
      child_event_id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      position: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
          ),
        ),
      ),
      role: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
      featured: v.optional(v.boolean(), false),
    }),
  }),
  v.description('Parameters to attach or update a sub-event membership'),
)

export type EventMembershipInput = v.InferOutput<typeof EventMembershipInputSchema>

export const EventMembershipsResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hero_state: v.picklist(['live', 'upcoming', 'past', 'empty']),
    hero_sub_event: v.optional(v.nullable(EventSummarySchema)),
    live_sub_events: v.array(EventSummarySchema),
    upcoming_sub_events: v.array(EventSummarySchema),
    past_sub_events: v.array(EventSummarySchema),
    sub_events: v.array(EventSummarySchema),
    parent_events: v.array(EventSummarySchema),
  }),
  v.description('Full hierarchy and categorized sub-event schedule for an event'),
)

export type EventMembershipsResponse = v.InferOutput<typeof EventMembershipsResponseSchema>

export const EventSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    title: v.string(),
    event_name_slug: v.string(),
    event_variation_slug: v.string(),
    description: v.optional(v.nullable(v.string())),
    full_details: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Full text dump of all event details, intended for agent and API consumption.',
        ),
      ),
    ),
    type_of: v.picklist(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    published: v.boolean(),
    elevated: v.optional(v.boolean()),
    priority_elevation: v.optional(v.boolean()),
    allow_articles: v.optional(v.boolean()),
    primary_stream_url: v.optional(v.nullable(v.string())),
    bg_color_hex: v.optional(v.nullable(v.string())),
    banner_image_url: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Wide page banner image URL (1600x320, 5:1).')),
    ),
    social_image_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Social sharing (og:image) and event card image URL (1200x630, 1.91:1).'),
      ),
    ),
    broadcast_config: v.optional(
      v.picklist(['no_broadcast', 'tagged_broadcast', 'global_broadcast']),
    ),
    broadcast_ended_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    user_id: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    organization_id: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    page_id: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    data: v.optional(v.nullable(v.object({}))),
    tags_array: v.optional(v.array(v.string())),
    cached_tag_list: v.optional(v.nullable(v.string())),
    parent_event_ids: v.optional(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    sub_event_ids: v.optional(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    parent_events: v.optional(v.array(EventSummarySchema)),
    sub_events: v.optional(v.array(EventSummarySchema)),
    schedule: v.optional(EventScheduleSummarySchema),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Representation of an event'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventInputSchema = v.pipe(
  v.object({
    event: v.object({
      title: v.string(),
      event_name_slug: v.string(),
      event_variation_slug: v.string(),
      description: v.optional(v.nullable(v.string())),
      body_markdown: v.optional(v.nullable(v.string())),
      full_details: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Full text dump of all event details.')),
      ),
      primary_stream_url: v.optional(v.nullable(v.string())),
      published: v.optional(v.boolean(), false),
      elevated: v.optional(v.boolean(), false),
      priority_elevation: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
        ),
      ),
      allow_articles: v.optional(v.boolean(), false),
      bg_color_hex: v.optional(v.nullable(v.string())),
      start_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type_of: v.optional(
        v.picklist(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
      ),
      organization_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      cover_image: v.optional(
        v.pipe(
          v.nullable(v.file()),
          v.description(
            'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
          ),
        ),
      ),
      banner_image: v.optional(
        v.pipe(
          v.nullable(v.file()),
          v.description('Wide page banner image upload (1600x320, 5:1; multipart/form-data).'),
        ),
      ),
      tag_list: v.optional(v.nullable(v.string())),
      parent_event_ids: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      sub_event_ids: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      sub_event_memberships: v.optional(
        v.array(
          v.object({
            child_event_id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            position: v.optional(v.pipe(v.number(), v.integer())),
            role: v.optional(v.nullable(v.string())),
            featured: v.optional(v.boolean()),
          }),
        ),
      ),
      data: v.optional(v.nullable(v.object({}))),
    }),
  }),
  v.description('Representation of an Event to be created/updated'),
)

export type EventInput = v.InferOutput<typeof EventInputSchema>

export const PageParamParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PerPageParam10to1000ParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const PerPageParam24to1000ParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '24',
  ),
  v.metadata({ default: 24 }),
)
export const PerPageParam30to1000ParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '30',
  ),
  v.metadata({ default: 30 }),
)
export const PerPageParam30to100ParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
    '30',
  ),
  v.metadata({ default: 30 }),
)
export const PerPageParam80to1000ParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '80',
  ),
  v.metadata({ default: 80 }),
)
export const ListingCategoryParamParamsSchema = v.string()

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
  response: v.array(AgentSessionIndexSchema),
})

export const postApiAgentSessionsHandler = defineHandler({
  json: v.object({
    title: v.optional(
      v.pipe(v.string(), v.description('Title for the session (auto-generated if omitted)')),
    ),
    curated_data: v.pipe(
      v.string(),
      v.description('JSON string of curated session data with messages array and metadata.'),
    ),
    s3_key: v.optional(
      v.pipe(v.string(), v.description('S3 object key from presign endpoint (optional).')),
    ),
    tool_name: v.optional(
      v.pipe(
        v.picklist([
          'antigravity_cli',
          'claude_code',
          'codex',
          'gemini_cli',
          'github_copilot',
          'opencode',
          'pi',
        ]),
        v.description('Tool that produced the session (e.g. claude_code, codex).'),
      ),
    ),
  }),
  response: AgentSessionIndexSchema,
})

export const getApiAgentSessionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AgentSessionShowSchema,
})

export const postApiAgentSessionsPresignHandler = defineHandler({
  json: v.object({
    content_length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10485760)),
      v.description('Exact size of the raw transcript in bytes.'),
    ),
  }),
  response: v.object({
    s3_key: v.string(),
    presigned_url: v.string(),
    headers: v.pipe(
      v.object({
        'Content-Type': v.string(),
        'Content-Length': v.string(),
        'x-amz-acl': v.string(),
      }),
      v.description(
        'Headers to send with the PUT to presigned_url. Each is part of the signature.',
      ),
    ),
  }),
})

export const getApiAgentSessionsIdRawUrlHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({ raw_url: v.string() }),
})

export const getApiAnalyticsTotalsHandler = defineHandler({
  query: v.partial(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getApiAnalyticsHistoricalHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.optional(v.string()),
    article_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getApiAnalyticsPastDayHandler = defineHandler({
  query: v.partial(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getApiAnalyticsReferrersHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.string(),
      end: v.string(),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getApiAnalyticsTopContributorsHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.string(),
      end: v.string(),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getApiAnalyticsFollowerEngagementHandler = defineHandler({
  query: v.partial(v.object({ start: v.string(), end: v.string() })),
})

export const getApiAnalyticsDashboardHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.string(),
      end: v.string(),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getApiAnalyticsHeatmapHandler = defineHandler({
  query: v.partial(v.object({ end: v.string() })),
})

export const getApiArticlesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    tag: v.optional(v.string()),
    tags: v.optional(v.string()),
    tags_exclude: v.optional(v.string()),
    username: v.optional(v.string()),
    state: v.optional(v.picklist(['fresh', 'rising', 'all'])),
    top: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 730 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(730),
      ),
    ),
    collection_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const postApiArticlesHandler = defineHandler({ json: ArticleSchema })

export const getApiArticlesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      q: v.string(),
      top: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 730 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(730),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ArticleIndexSchema),
})

export const getApiArticlesLatestHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const getApiArticlesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({}),
})

export const putApiArticlesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  json: ArticleSchema,
})

export const getApiArticlesUsernameSlugHandler = defineHandler({
  param: v.object({ username: v.string(), slug: v.string() }),
  response: v.object({}),
})

export const getApiArticlesMeHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const getApiArticlesMePublishedHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const getApiArticlesMeUnpublishedHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const getApiArticlesMeAllHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const putApiArticlesIdUnpublishHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  query: v.partial(v.object({ note: v.string() })),
})

export const getApiArticlesSemanticSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    threshold: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        title: v.string(),
        description: v.nullable(v.string()),
        cover_image: v.nullable(v.string()),
        slug: v.string(),
        path: v.string(),
        url: v.string(),
        comments_count: v.pipe(v.number(), v.integer()),
        public_reactions_count: v.pipe(v.number(), v.integer()),
        published_at: v.string(),
        distance: v.number(),
        similarity: v.number(),
      }),
    ),
  ),
})

export const postApiArticlesPreviewHandler = defineHandler({
  json: ArticleSchema,
  response: v.partial(
    v.object({
      processed_html: v.string(),
      body_html: v.string(),
      title: v.nullable(v.string()),
      description: v.nullable(v.string()),
      tags: v.nullable(v.array(v.string())),
      cover_image: v.nullable(v.string()),
      reading_time_minutes: v.pipe(v.number(), v.integer()),
      ai_disclosure_level: v.nullable(v.string()),
    }),
  ),
})

export const getApiSegmentsHandler = defineHandler({
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(SegmentSchema),
})

export const postApiSegmentsHandler = defineHandler({})

export const getApiSegmentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  response: v.object({}),
})

export const deleteApiSegmentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const getApiSegmentsIdUsersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(UserSchema),
})

export const putApiSegmentsIdAddUsersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  json: SegmentUserIdsSchema,
})

export const putApiSegmentsIdRemoveUsersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  json: SegmentUserIdsSchema,
})

export const getApiBadgeAchievementsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(BadgeAchievementSchema),
})

export const postApiBadgeAchievementsHandler = defineHandler({
  json: v.partial(
    v.object({
      badge_achievement: v.object({
        user_id: v.pipe(v.number(), v.integer()),
        badge_id: v.pipe(v.number(), v.integer()),
        rewarding_context_message_markdown: v.optional(v.string()),
        include_default_description: v.optional(v.boolean()),
        metadata: v.optional(v.looseObject({})),
      }),
    }),
  ),
  response: BadgeAchievementSchema,
})

export const getApiBadgeAchievementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BadgeAchievementSchema,
})

export const deleteApiBadgeAchievementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiBadgesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(BadgeSchema),
})

export const postApiBadgesHandler = defineHandler({
  json: v.partial(
    v.object({
      badge: v.object({
        title: v.string(),
        description: v.string(),
        remote_badge_image_url: v.string(),
        credits_awarded: v.optional(v.pipe(v.number(), v.integer())),
        allow_multiple_awards: v.optional(v.boolean()),
      }),
    }),
  ),
  response: BadgeSchema,
})

export const getApiBadgesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BadgeSchema,
})

export const deleteApiBadgesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiBadgesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      badge: v.partial(
        v.object({
          title: v.string(),
          description: v.string(),
          credits_awarded: v.pipe(v.number(), v.integer()),
          allow_multiple_awards: v.boolean(),
        }),
      ),
    }),
  ),
  response: BadgeSchema,
})

export const getApiBillboardCampaignsHandler = defineHandler({
  response: v.array(BillboardCampaignSchema),
})

export const postApiBillboardCampaignsHandler = defineHandler({
  json: BillboardCampaignSchema,
  response: BillboardCampaignSchema,
})

export const getApiBillboardCampaignsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BillboardCampaignSchema,
})

export const putApiBillboardCampaignsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: BillboardCampaignSchema,
  response: BillboardCampaignSchema,
})

export const getApiBillboardsHandler = defineHandler({ response: v.array(BillboardSchema) })

export const postApiBillboardsHandler = defineHandler({
  json: v.object({}),
  response: v.object({}),
})

export const getApiBillboardsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const putApiBillboardsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  json: v.object({}),
  response: v.object({}),
})

export const putApiBillboardsIdUnpublishHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const postApiBillboardsPreviewHandler = defineHandler({
  json: v.object({
    body_markdown: v.optional(
      v.pipe(v.string(), v.description('The text (in markdown or raw HTML) of the ad')),
    ),
    minimized_body_markdown: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional minimized markdown copy')),
    ),
    placement_area: v.optional(
      v.nullable(
        v.picklist([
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
        ]),
      ),
    ),
    render_mode: v.optional(v.picklist(['forem_markdown', 'raw']), 'forem_markdown'),
  }),
  response: v.partial(
    v.object({
      processed_html: v.nullable(v.string()),
      minimized_processed_html: v.nullable(v.string()),
    }),
  ),
})

export const getApiCommentsHandler = defineHandler({
  query: v.object({
    page: v.optional(v.string()),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    a_id: v.optional(v.string()),
    p_id: v.optional(v.string()),
  }),
  response: v.array(CommentSchema),
})

export const getApiCommentsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postApiCommentsPreviewHandler = defineHandler({
  json: v.partial(
    v.object({
      body_markdown: v.pipe(v.string(), v.description('The comment body in Markdown format')),
    }),
  ),
  response: v.partial(v.object({ processed_html: v.string() })),
})

export const getApiConceptsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ConceptSchema),
})

export const getApiConceptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ConceptSchema,
})

export const patchApiConceptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      concept: v.partial(
        v.object({ score: v.number(), description: v.string(), similarity_threshold: v.number() }),
      ),
    }),
  ),
  response: ConceptSchema,
})

export const getApiConceptsIdArticlesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      sort: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ArticleIndexSchema),
})

export const getApiAdminConceptsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ConceptSchema),
})

export const postApiAdminConceptsHandler = defineHandler({
  json: v.partial(
    v.object({
      concept: v.object({
        name: v.string(),
        description: v.optional(v.string()),
        parent_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        similarity_threshold: v.optional(v.number()),
        score: v.optional(v.number()),
      }),
    }),
  ),
  response: ConceptSchema,
})

export const getApiAdminConceptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConceptSchema,
})

export const deleteApiAdminConceptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiAdminConceptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      concept: v.partial(
        v.object({
          name: v.string(),
          description: v.string(),
          parent_id: v.nullable(v.pipe(v.number(), v.integer())),
          similarity_threshold: v.number(),
          score: v.number(),
        }),
      ),
    }),
  ),
  response: ConceptSchema,
})

export const postApiAdminConceptsIdTriggerLookbackHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ days: v.pipe(v.number(), v.integer()) }),
})

export const getApiConceptsSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    threshold: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        slug: v.string(),
        description: v.nullable(v.string()),
        parent_id: v.nullable(v.pipe(v.number(), v.integer())),
        score: v.number(),
        similarity_threshold: v.nullable(v.number()),
        created_at: v.string(),
        updated_at: v.string(),
        distance: v.number(),
        similarity: v.number(),
      }),
    ),
  ),
})

export const getApiEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      type_of: v.picklist([
        'live_stream',
        'takeover',
        'other',
        'challenge',
        'meetup',
        'conference',
      ]),
      scope: v.literal('top_level'),
      members: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parent_event_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      child_event_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(EventSchema),
})

export const postApiEventsHandler = defineHandler({ json: EventInputSchema, response: EventSchema })

export const getApiEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EventSchema,
})

export const deleteApiEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EventInputSchema,
  response: EventSchema,
})

export const getApiEventsEventIdMembershipsHandler = defineHandler({
  param: v.object({
    event_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EventMembershipsResponseSchema,
})

export const postApiEventsEventIdMembershipsHandler = defineHandler({
  param: v.object({
    event_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EventMembershipInputSchema,
  response: EventMembershipSchema,
})

export const deleteApiEventsEventIdMembershipsIdHandler = defineHandler({
  param: v.object({
    event_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiEventsEventIdMembershipsIdHandler = defineHandler({
  param: v.object({
    event_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EventMembershipInputSchema,
  response: EventMembershipSchema,
})

export const patchApiFeedbackMessagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(v.object({ feedback_message: v.object({ status: v.string() }) })),
})

export const getApiFollowsTagsHandler = defineHandler({ response: v.array(FollowedTagSchema) })

export const getApiFollowersUsersHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    sort: v.optional(v.string()),
  }),
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          type_of: v.pipe(v.string(), v.description('user_follower by default')),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          user_id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The follower's user id"),
          ),
          name: v.pipe(v.string(), v.description("The follower's name")),
          path: v.pipe(v.string(), v.description("A path to the follower's profile")),
          profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
        }),
      ),
      v.description('A follower'),
    ),
  ),
})

export const postApiFollowsHandler = defineHandler({
  json: v.partial(
    v.object({
      user_ids: v.array(v.pipe(v.number(), v.integer())),
      organization_ids: v.array(v.pipe(v.number(), v.integer())),
    }),
  ),
  response: v.partial(v.object({ outcome: v.string() })),
})

export const getApiHealthChecksAppHandler = defineHandler({
  header: v.partial(v.object({ 'health-check-token': v.string() })),
})

export const getApiHealthChecksDatabaseHandler = defineHandler({
  header: v.partial(v.object({ 'health-check-token': v.string() })),
})

export const getApiHealthChecksCacheHandler = defineHandler({
  header: v.partial(v.object({ 'health-check-token': v.string() })),
})

export const postApiImagesHandler = defineHandler({
  form: v.object({ image: v.pipe(v.file(), v.description('The image file to upload.')) }),
  response: ImageUrlSchema,
})

export const postApiImagesGenerateHandler = defineHandler({
  json: v.object({
    prompt: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1000)),
      v.description('A description of the image to generate.'),
    ),
    aspect_ratio: v.optional(
      v.pipe(
        v.picklist(['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9']),
        v.description("Aspect ratio of the image. Defaults to this Forem's cover image shape."),
      ),
    ),
  }),
  response: ImageUrlSchema,
})

export const getApiInstanceHandler = defineHandler({})

export const getApiV1OpenapiJsonHandler = defineHandler({
  response: v.object({ openapi: v.string(), info: v.object({}), paths: v.object({}) }),
})

export const getApiOrganizationsOrganizationIdArticleAnalyticsHandler = defineHandler({
  param: v.object({
    organization_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
  response: v.array(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      title: v.string(),
      path: v.string(),
      url: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
      organization_id: v.pipe(v.number(), v.integer()),
      published_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page_views_count: v.pipe(v.number(), v.integer()),
      public_reactions_count: v.pipe(v.number(), v.integer()),
      comments_count: v.pipe(v.number(), v.integer()),
      daily: v.optional(
        v.pipe(
          v.array(
            v.object({
              date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              page_views: v.pipe(v.number(), v.integer()),
              comments: v.pipe(v.number(), v.integer()),
              reactions: v.object({
                total: v.pipe(v.number(), v.integer()),
                like: v.pipe(v.number(), v.integer()),
                readinglist: v.pipe(v.number(), v.integer()),
                unicorn: v.pipe(v.number(), v.integer()),
                exploding_head: v.pipe(v.number(), v.integer()),
                raised_hands: v.pipe(v.number(), v.integer()),
                fire: v.pipe(v.number(), v.integer()),
              }),
            }),
          ),
          v.description('Present only when start and end are given.'),
        ),
      ),
    }),
  ),
})

export const getApiOrganizationsOrganizationIdArticleReactionsHandler = defineHandler({
  param: v.object({
    organization_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    article_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(
    v.object({
      article_id: v.pipe(v.number(), v.integer()),
      category: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: v.object({
        user_id: v.pipe(v.number(), v.integer()),
        username: v.string(),
        name: v.string(),
        github_username: v.nullable(v.string()),
        twitter_username: v.nullable(v.string()),
      }),
    }),
  ),
})

export const getApiOrganizationsUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: v.object({}),
})

export const getApiOrganizationsOrganizationIdOrUsernameUsersHandler = defineHandler({
  param: v.object({ organization_id_or_username: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(UserSchema),
})

export const getApiOrganizationsOrganizationIdOrUsernameListingsHandler = defineHandler({
  param: v.object({ organization_id_or_username: v.string() }),
  response: v.array(v.object({})),
})

export const getApiOrganizationsOrganizationIdOrUsernameArticlesHandler = defineHandler({
  param: v.object({ organization_id_or_username: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const getApiOrganizationsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(OrganizationSchema),
})

export const postApiOrganizationsHandler = defineHandler({ json: OrganizationSchema })

export const getApiOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({}),
})

export const putApiOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  json: OrganizationSchema,
})

export const deleteApiOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const getApiPagesHandler = defineHandler({
  query: v.partial(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64' }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      event_id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64' }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      kind: v.literal('embed'),
    }),
  ),
  response: v.array(PageSchema),
})

export const postApiPagesHandler = defineHandler({
  json: v.object({
    title: v.optional(v.pipe(v.string(), v.description('Title of the page'))),
    slug: v.optional(
      v.pipe(
        v.string(),
        v.description('Used to link to this page in URLs, must be unique and URL-safe'),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('For internal use, helps similar pages from one another')),
    ),
    body_markdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The text (in markdown) of the page (required unless the template is embed_html)',
        ),
      ),
    ),
    body_html: v.optional(
      v.pipe(
        v.string(),
        v.description('For embed_html organization pages, the HTML document (required for them)'),
      ),
    ),
    slug_suffix: v.optional(
      v.pipe(
        v.string(),
        v.description('For organization pages, the part of the slug after the organization prefix'),
      ),
    ),
    body_json: v.optional(v.pipe(v.string(), v.description('For JSON pages, the JSON body'))),
    is_top_level_path: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        ),
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the organization the page belongs to'),
      ),
    ),
    event_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the event the page belongs to'),
      ),
    ),
    position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Display order position for organization pages'),
      ),
    ),
    show_in_navigation: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
      ),
    ),
    template: v.pipe(
      v.optional(
        v.picklist([
          'contained',
          'full_within_layout',
          'nav_bar_included',
          'json',
          'css',
          'txt',
          'embed_html',
        ]),
        'contained',
      ),
      v.description('Controls what kind of layout the page is rendered in'),
    ),
  }),
})

export const getApiPagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  response: PageSchema,
})

export const putApiPagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  json: PageSchema,
  response: PageSchema,
})

export const deleteApiPagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
  response: PageSchema,
})

export const postApiPagesPreviewHandler = defineHandler({
  json: v.partial(
    v.object({
      body_markdown: v.pipe(v.string(), v.description('The text (in markdown) of the page')),
      body_html: v.pipe(
        v.nullable(v.string()),
        v.description('Raw HTML for site admin pages when body_markdown is omitted'),
      ),
      organization_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The ID of the organization the page belongs to, if previewing an organization page',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ processed_html: v.string() })),
})

export const getApiPodcastEpisodesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    username: v.optional(v.string()),
  }),
  response: v.array(PodcastEpisodeIndexSchema),
})

export const getApiProfileImagesUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: v.object({}),
})

export const postApiReactionsToggleHandler = defineHandler({
  query: v.object({
    category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
    reactable_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    reactable_type: v.picklist(['Comment', 'Article', 'User']),
  }),
})

export const postApiReactionsHandler = defineHandler({
  query: v.object({
    category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
    reactable_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    reactable_type: v.picklist(['Comment', 'Article', 'User']),
  }),
})

export const getApiReadinglistHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const getApiRecommendedArticlesListsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
    }),
  ),
  response: v.array(RecommendedArticlesListSchema),
})

export const postApiRecommendedArticlesListsHandler = defineHandler({
  json: v.object({
    name: v.optional(v.string()),
    placement_area: v.string(),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    user_id: v.pipe(v.number(), v.integer()),
    article_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  }),
  response: RecommendedArticlesListSchema,
})

export const getApiRecommendedArticlesListsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RecommendedArticlesListSchema,
})

export const patchApiRecommendedArticlesListsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.string(),
      placement_area: v.string(),
      expires_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user_id: v.pipe(v.number(), v.integer()),
      article_ids: v.array(v.pipe(v.number(), v.integer())),
    }),
  ),
  response: RecommendedArticlesListSchema,
})

export const getApiRelatedArticlesHandler = defineHandler({
  query: v.object({
    organization_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    mode: v.optional(v.picklist(['keyword', 'hybrid']), 'keyword'),
    q: v.pipe(v.string(), v.maxCodePoints(500)),
    sort: v.optional(v.picklist(['recent', 'relevance']), 'recent'),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(
    v.intersect([
      ArticleIndexSchema,
      v.object({
        discovery_match: v.array(v.picklist(['keyword', 'semantic'])),
        discovery_rank: v.optional(
          v.pipe(
            v.number(),
            v.description('Relevance score, comparable within one response only.'),
          ),
        ),
      }),
    ]),
  ),
})

export const getApiAdminRequestRedirectsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RequestRedirectSchema),
})

export const postApiAdminRequestRedirectsHandler = defineHandler({
  json: v.partial(
    v.object({
      request_redirect: v.object({
        original_url: v.string(),
        destination_url: v.string(),
        request_domain: v.string(),
      }),
    }),
  ),
  response: RequestRedirectSchema,
})

export const getApiAdminRequestRedirectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RequestRedirectSchema,
})

export const deleteApiAdminRequestRedirectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiAdminRequestRedirectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      request_redirect: v.partial(
        v.object({
          original_url: v.string(),
          destination_url: v.string(),
          request_domain: v.string(),
        }),
      ),
    }),
  ),
  response: RequestRedirectSchema,
})

export const getApiSubforemsHandler = defineHandler({ response: v.array(SubforemSchema) })

export const getApiSurveysHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    active: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
  }),
  response: v.array(SurveySchema),
})

export const postApiSurveysHandler = defineHandler({
  json: SurveyInputSchema,
  response: SurveyWithPollsSchema,
})

export const getApiSurveysIdOrSlugHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: SurveyWithPollsSchema,
})

export const deleteApiSurveysIdOrSlugHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
})

export const patchApiSurveysIdOrSlugHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  json: SurveyInputSchema,
  response: SurveyWithPollsSchema,
})

export const getApiSurveysIdOrSlugPollVotesHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.array(PollVoteSchema),
})

export const getApiSurveysIdOrSlugPollTextResponsesHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.array(PollTextResponseSchema),
})

export const getApiTagsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    name: v.optional(v.string()),
  }),
  response: v.array(TagSchema),
})

export const postApiTagsHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.metadata({ examples: ['javascript'] })),
    pretty_name: v.optional(v.nullable(v.string())),
    short_summary: v.optional(v.nullable(v.string())),
    wiki_body_markdown: v.optional(v.nullable(v.string())),
    supported: v.optional(v.boolean()),
    bg_color_hex: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#1E90FF'] }))),
    text_color_hex: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#FFFFFF'] })),
    ),
    context_note_instructions: v.optional(v.nullable(v.string())),
  }),
  response: ExtendedTagSchema,
})

export const getApiTagsSupportedHandler = defineHandler({ response: v.array(TagSchema) })

export const putApiTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  json: v.partial(
    v.object({
      pretty_name: v.nullable(v.string()),
      short_summary: v.nullable(v.string()),
      wiki_body_markdown: v.nullable(v.string()),
      supported: v.boolean(),
      bg_color_hex: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#1E90FF'] })),
      text_color_hex: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#FFFFFF'] })),
      context_note_instructions: v.nullable(v.string()),
    }),
  ),
  response: ExtendedTagSchema,
})

export const postApiTagsIdModeratorsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  json: v.partial(
    v.object({
      user_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(v.string(), v.metadata({ examples: ['ben'] })),
    }),
  ),
  response: v.object({
    tag_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tag_name: v.string(),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    username: v.string(),
  }),
})

export const deleteApiTagsIdModeratorsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  json: v.partial(
    v.object({
      user_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(v.string(), v.metadata({ examples: ['ben'] })),
    }),
  ),
  response: v.object({
    tag_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tag_name: v.string(),
    user_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    username: v.string(),
  }),
})

export const getApiTrendsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(TrendSchema),
})

export const getApiTrendsIdOrSlugHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.object({}),
})

export const getApiTrendsTrendIdOrSlugArticlesHandler = defineHandler({
  param: v.object({ trend_id_or_slug: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(ArticleIndexSchema),
})

export const putApiUsersIdSuspendHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const putApiUsersIdLimitedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const deleteApiUsersIdLimitedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const putApiUsersIdSpamHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const deleteApiUsersIdSpamHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const putApiUsersIdTrustedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const deleteApiUsersIdTrustedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const putApiUsersIdBaseSubscriberHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const deleteApiUsersIdBaseSubscriberHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const getApiUsersMeHandler = defineHandler({ response: v.object({}) })

export const getApiUsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const getApiUsersSearchHandler = defineHandler({
  query: v.object({ email: v.string() }),
  response: ExtendedUserSchema,
})

export const putApiUsersIdUnpublishHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
})

export const getApiAdminUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      email: v.string(),
      username: v.string(),
    }),
  ),
})

export const postApiAdminUsersHandler = defineHandler({ json: UserInviteParamSchema })

export const getApiAdminUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiAdminUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.string(),
      username: v.string(),
      summary: v.string(),
      location: v.string(),
      website_url: v.string(),
    }),
  ),
})

export const putApiAdminUsersIdEmailHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ email: v.string() }),
})

export const putApiAdminUsersIdStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ status: v.string(), note: v.optional(v.string()) }),
})

export const putApiAdminUsersIdNotificationSettingsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    notification_setting: v.partial(
      v.object({
        email_newsletter: v.boolean(),
        email_digest_periodic: v.boolean(),
        email_comment_notifications: v.boolean(),
        email_follower_notifications: v.boolean(),
        email_mention_notifications: v.boolean(),
        email_unread_notifications: v.boolean(),
        email_badge_notifications: v.boolean(),
      }),
    ),
  }),
})

export const postApiAdminUsersIdMergeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ merge_user_id: v.pipe(v.number(), v.integer()) }),
})

export const getApiAdminUsersUserIdNotesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postApiAdminUsersUserIdNotesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ content: v.string(), reason: v.optional(v.string()) }),
})

export const getApiAdminUsersUserIdIdentitiesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postApiAdminUsersUserIdIdentitiesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ provider: v.string(), uid: v.string(), username: v.optional(v.string()) }),
})

export const deleteApiAdminUsersUserIdIdentitiesIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postApiAdminUsersIdentitiesBulkHandler = defineHandler({
  json: v.object({
    provider: v.string(),
    identities: v.array(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        uid: v.pipe(
          v.string(),
          v.description('Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).'),
        ),
      }),
    ),
  }),
})

export const getApiVideosHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '24',
      ),
      v.metadata({ default: 24 }),
    ),
  }),
  response: v.array(VideoArticleSchema),
})
