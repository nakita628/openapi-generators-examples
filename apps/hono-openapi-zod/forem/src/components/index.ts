import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ImageUrlSchema = z
  .object({ url: z.url() })
  .meta({
    description:
      "An image hosted by this Forem, usable in body_markdown or as an article's main_image",
  })
  .meta({ ref: 'ImageUrl' })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const ArticleFlareTagSchema = z
  .object({
    name: z.string().exactOptional(),
    bg_color_hex: z
      .string()
      .nullable()
      .meta({ description: 'Background color (hexadecimal)' })
      .exactOptional(),
    text_color_hex: z
      .string()
      .nullable()
      .meta({ description: 'Text color (hexadecimal)' })
      .exactOptional(),
  })
  .meta({ description: 'Flare tag of the article' })
  .meta({ ref: 'ArticleFlareTag' })

export type ArticleFlareTag = z.infer<typeof ArticleFlareTagSchema>

export const SharedUserSchema = z
  .object({
    name: z.string().exactOptional(),
    username: z.string().exactOptional(),
    twitter_username: z.string().nullable().exactOptional(),
    github_username: z.string().nullable().exactOptional(),
    website_url: z.url().nullable().exactOptional(),
    profile_image: z.string().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.string().meta({ description: 'Profile image (90x90)' }).exactOptional(),
  })
  .meta({ description: 'The resource creator' })
  .meta({ ref: 'SharedUser' })

export type SharedUser = z.infer<typeof SharedUserSchema>

export const SharedOrganizationSchema = z
  .object({
    name: z.string().exactOptional(),
    username: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    profile_image: z.url().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.url().meta({ description: 'Profile image (90x90)' }).exactOptional(),
  })
  .meta({ description: 'The organization the resource belongs to' })
  .meta({ ref: 'SharedOrganization' })

export type SharedOrganization = z.infer<typeof SharedOrganizationSchema>

export const ArticleIndexSchema = z
  .looseObject({
    type_of: z.string(),
    id: z.int32(),
    title: z.string(),
    description: z.string(),
    cover_image: z.url().nullable(),
    readable_publish_date: z.string(),
    social_image: z.url(),
    tag_list: z.array(z.string()),
    tags: z.string(),
    slug: z.string(),
    path: z.string(),
    url: z.url(),
    canonical_url: z.url(),
    positive_reactions_count: z.int32(),
    public_reactions_count: z.int32(),
    created_at: z.iso.datetime({ offset: true }),
    edited_at: z.iso.datetime({ offset: true }).nullable(),
    crossposted_at: z.iso.datetime({ offset: true }).nullable(),
    published_at: z.iso.datetime({ offset: true }),
    last_comment_at: z.iso.datetime({ offset: true }),
    published_timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Crossposting or published date time' }),
    reading_time_minutes: z.int32().meta({ description: 'Reading time, in minutes' }),
    ai_disclosure_level: z
      .enum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'])
      .meta({ description: 'Level of AI tooling usage disclosure' })
      .exactOptional(),
    ai_disclosure_label: z
      .string()
      .meta({ description: 'Human-readable label of AI disclosure' })
      .exactOptional(),
    user: SharedUserSchema,
    flare_tag: ArticleFlareTagSchema.exactOptional(),
    organization: SharedOrganizationSchema.exactOptional(),
  })
  .refine((val) => ['comments_count'].every((key) => Object.hasOwn(val, key)))
  .meta({ description: 'Representation of an article or post returned in a list' })
  .meta({ ref: 'ArticleIndex' })

export type ArticleIndex = z.infer<typeof ArticleIndexSchema>

export const VideoArticleSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    path: z.string().exactOptional(),
    cloudinary_video_url: z.string().exactOptional(),
    title: z.string().exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    video_duration_in_minutes: z.string().exactOptional(),
    video_source_url: z.string().exactOptional(),
    user: z
      .object({ name: z.string().exactOptional() })
      .meta({ description: 'Author of the article' })
      .exactOptional(),
  })
  .meta({ description: 'Representation of an Article with video' })
  .meta({ ref: 'VideoArticle' })

export type VideoArticle = z.infer<typeof VideoArticleSchema>

export const ArticleSchema = z
  .object({
    article: z
      .object({
        title: z.string().exactOptional(),
        body_markdown: z.string().exactOptional(),
        published: z.boolean().default(false).exactOptional(),
        series: z.string().nullable().exactOptional(),
        main_image: z.string().nullable().exactOptional(),
        canonical_url: z.string().nullable().exactOptional(),
        description: z.string().exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Up to 4 tags, as an array of strings' })
          .exactOptional(),
        organization_id: z.int().nullable().exactOptional(),
        ai_disclosure_level: z
          .enum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'])
          .meta({ description: 'Level of AI tooling usage disclosure' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Representation of an Article to be created/updated' })
  .meta({ ref: 'Article' })

export type Article = z.infer<typeof ArticleSchema>

export const OrganizationSchema = z
  .object({
    type_of: z.string().exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    url: z.string().exactOptional(),
    location: z.string().exactOptional(),
    joined_at: z.string().exactOptional(),
    tech_stack: z.string().exactOptional(),
    tag_line: z.string().nullable().exactOptional(),
    story: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Representation of an Organization' })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const FollowedTagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Tag id' }),
    name: z.string(),
    points: z.float32(),
  })
  .meta({ description: 'Representation of a followed tag' })
  .meta({ ref: 'FollowedTag' })

export type FollowedTag = z.infer<typeof FollowedTagSchema>

export const TagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Tag id' })
      .exactOptional(),
    name: z.string().exactOptional(),
    bg_color_hex: z.string().nullable().exactOptional(),
    text_color_hex: z.string().nullable().exactOptional(),
    short_summary: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Representation of a tag' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const ExtendedTagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Tag id' }),
    name: z.string(),
    pretty_name: z.string().nullable(),
    short_summary: z.string().nullable(),
    supported: z.boolean(),
    wiki_body_markdown: z.string().nullable(),
    context_note_instructions: z.string().nullable(),
    bg_color_hex: z.string().nullable(),
    text_color_hex: z.string().nullable(),
  })
  .meta({
    description: 'Representation of a tag with its editable fields, returned when a tag is updated',
  })
  .meta({ ref: 'ExtendedTag' })

export type ExtendedTag = z.infer<typeof ExtendedTagSchema>

export const PageSchema = z
  .object({
    title: z.string().meta({ description: 'Title of the page' }),
    slug: z
      .string()
      .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
    description: z
      .string()
      .meta({ description: 'For internal use, helps similar pages from one another' }),
    body_markdown: z
      .string()
      .nullable()
      .meta({ description: 'The text (in markdown) of the ad (required)' })
      .exactOptional(),
    body_json: z
      .string()
      .nullable()
      .meta({ description: 'For JSON pages, the JSON body' })
      .exactOptional(),
    body_html: z
      .string()
      .nullable()
      .meta({
        description: 'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
      })
      .exactOptional(),
    is_top_level_path: z
      .boolean()
      .meta({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      })
      .exactOptional(),
    social_image: z.object({}).nullable().exactOptional(),
    organization_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'The ID of the organization the page belongs to, if any' })
      .exactOptional(),
    event_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'The ID of the event the page belongs to, if any' })
      .exactOptional(),
    position: z
      .int32()
      .meta({ description: 'Display order position for organization pages' })
      .exactOptional(),
    show_in_navigation: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
      })
      .exactOptional(),
    template: z
      .enum([
        'contained',
        'full_within_layout',
        'nav_bar_included',
        'json',
        'css',
        'txt',
        'embed_html',
      ])
      .default('contained')
      .meta({ description: 'Controls what kind of layout the page is rendered in' }),
  })
  .meta({ description: 'Representation of a page object' })
  .meta({ ref: 'Page' })

export type Page = z.infer<typeof PageSchema>

export const SharedPodcastSchema = z
  .object({
    title: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    image_url: z.url().meta({ description: 'Podcast image url' }).exactOptional(),
  })
  .meta({ description: 'The podcast that the resource belongs to' })
  .meta({ ref: 'SharedPodcast' })

export type SharedPodcast = z.infer<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = z
  .object({
    type_of: z.string(),
    id: z.int32(),
    class_name: z.string(),
    path: z.string(),
    title: z.string(),
    image_url: z.url().meta({ description: 'Podcast episode image url or podcast image url' }),
    podcast: SharedPodcastSchema,
  })
  .meta({ description: 'Representation of a podcast episode returned in a list' })
  .meta({ ref: 'PodcastEpisodeIndex' })

export type PodcastEpisodeIndex = z.infer<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = z
  .object({
    type_of: z.string().meta({ description: 'Return profile_image' }).exactOptional(),
    image_of: z
      .string()
      .meta({
        description: 'Determines the type of the profile image owner (user or organization)',
      })
      .exactOptional(),
    profile_image: z.string().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.string().meta({ description: 'Profile image (90x90)' }).exactOptional(),
  })
  .meta({ description: 'A profile image object' })
  .meta({ ref: 'ProfileImage' })

export type ProfileImage = z.infer<typeof ProfileImageSchema>

export const UserSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    website_url: z.string().nullable().exactOptional(),
    location: z.string().nullable().exactOptional(),
    joined_at: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
  })
  .meta({ description: 'The representation of a user returned in a list' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const ExtendedUserSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description:
          'Email (requires authentication and if user allows displaying email on their profile) or nil',
      })
      .exactOptional(),
    website_url: z.string().nullable().exactOptional(),
    location: z.string().nullable().exactOptional(),
    joined_at: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
    badge_ids: z
      .array(z.int())
      .meta({ description: 'ids of the badges awarded to the user' })
      .exactOptional(),
  })
  .meta({ description: 'The representation of a user' })
  .meta({ ref: 'ExtendedUser' })

export type ExtendedUser = z.infer<typeof ExtendedUserSchema>

export const MyUserSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    github_username: z.string().exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description:
          "Authenticated user's own email address, always returned regardless of display_email_on_profile setting",
      })
      .exactOptional(),
    website_url: z.string().nullable().exactOptional(),
    location: z.string().nullable().exactOptional(),
    joined_at: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
    badge_ids: z
      .array(z.int())
      .meta({ description: 'ids of the badges awarded to the user' })
      .exactOptional(),
    followers_count: z.int().exactOptional(),
  })
  .meta({ description: 'The representation of a user when accessed by themselves' })
  .meta({ ref: 'MyUser' })

export type MyUser = z.infer<typeof MyUserSchema>

export const CommentSchema = z
  .object({
    type_of: z.string().exactOptional(),
    id_code: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    image_url: z.url().meta({ description: 'Podcast image url' }).exactOptional(),
    ai_disclosure_level: z
      .enum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'])
      .meta({ description: 'Level of AI tooling usage disclosure' })
      .exactOptional(),
    ai_disclosure_label: z
      .string()
      .meta({ description: 'Human-readable label of AI disclosure' })
      .exactOptional(),
  })
  .meta({ description: 'A Comment on an Article or Podcast Episode' })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const UserInviteParamSchema = z
  .object({ email: z.string().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ description: 'User invite parameters' })
  .meta({ ref: 'UserInviteParam' })

export type UserInviteParam = z.infer<typeof UserInviteParamSchema>

export const BillboardSchema = z
  .object({
    id: z.int().meta({ description: 'The ID of the Billboard' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'For internal use, helps distinguish ads from one another' }),
    body_markdown: z.string().meta({ description: 'The text (in markdown) of the ad (required)' }),
    approved: z
      .boolean()
      .meta({ description: 'Ad must be both published and approved to be in rotation' })
      .exactOptional(),
    published: z
      .boolean()
      .meta({ description: 'Ad must be both published and approved to be in rotation' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.',
      })
      .exactOptional(),
    organization_id: z
      .int()
      .nullable()
      .meta({ description: 'Identifies the organization to which the ad belongs' })
      .exactOptional(),
    creator_id: z
      .int()
      .nullable()
      .meta({ description: 'Identifies the user who created the ad.' })
      .exactOptional(),
    placement_area: z
      .enum([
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
      ])
      .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
    tag_list: z
      .string()
      .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
      .exactOptional(),
    exclude_article_ids: z
      .string()
      .nullable()
      .meta({
        description:
          'Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs',
      })
      .exactOptional(),
    audience_segment_id: z
      .int()
      .meta({ description: 'Specifies a specific audience segment who will see this billboard' })
      .exactOptional(),
    audience_segment_type: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)',
      })
      .exactOptional(),
    target_geolocations: z
      .array(z.string())
      .meta({
        description:
          'Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)',
      })
      .exactOptional(),
    display_to: z
      .enum(['all', 'logged_in', 'logged_out'])
      .default('all')
      .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
      .exactOptional(),
    render_mode: z
      .enum(['forem_markdown', 'raw'])
      .default('forem_markdown')
      .meta({
        description: 'Controls whether body_markdown is rendered as Forem Markdown or raw HTML',
      })
      .exactOptional(),
    isolate_content: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox',
      })
      .exactOptional(),
    type_of: z
      .enum(['in_house', 'community', 'external'])
      .default('in_house')
      .meta({
        description:
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
      })
      .exactOptional(),
  })
  .meta({ description: 'Billboard, aka Widget, ex. Display Ad' })
  .meta({ ref: 'Billboard' })

export type Billboard = z.infer<typeof BillboardSchema>

export const BillboardCampaignSchema = z
  .object({
    id: z.int().meta({ description: 'The ID of the BillboardCampaign' }).exactOptional(),
    name: z.string().meta({ description: 'The campaign name (required)' }),
    organization_id: z
      .int()
      .nullable()
      .meta({ description: 'Optional organization that owns the campaign' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Timestamp when the campaign expires and its billboards are taken down',
      })
      .exactOptional(),
    max_impressions_count: z
      .int()
      .meta({
        description: "Total impression cap across the campaign's billboards (0 means no cap)",
      })
      .exactOptional(),
    max_clicks_count: z
      .int()
      .meta({ description: "Total click cap across the campaign's billboards (0 means no cap)" })
      .exactOptional(),
    ideal_daily_impressions: z
      .int()
      .meta({
        description:
          'Target daily impressions for automated 10-minute titration (0 disables pacing)',
      })
      .exactOptional(),
    delivery_throttle_rate: z
      .number()
      .meta({
        description:
          'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description:
      'Groups billboards that share delivery caps, an end date, and ideal daily impression pacing',
  })
  .meta({ ref: 'BillboardCampaign' })

export type BillboardCampaign = z.infer<typeof BillboardCampaignSchema>

export const SegmentSchema = z
  .object({
    id: z.int().meta({ description: 'The ID of the segment' }).exactOptional(),
    type_of: z
      .literal('manual')
      .default('manual')
      .meta({ description: 'Marks the segment as manually managed (other types are internal)' })
      .exactOptional(),
    user_count: z
      .int()
      .meta({ description: 'The current number of users in the segment' })
      .exactOptional(),
  })
  .meta({ description: 'A manually managed audience segment' })
  .meta({ ref: 'Segment' })

export type Segment = z.infer<typeof SegmentSchema>

export const SegmentUserIdsSchema = z
  .object({ user_ids: z.array(z.int()).max(10000).exactOptional() })
  .meta({ ref: 'SegmentUserIds' })

export type SegmentUserIds = z.infer<typeof SegmentUserIdsSchema>

export const AgentSessionIndexSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    slug: z.string(),
    title: z.string(),
    tool_name: z
      .string()
      .meta({ description: 'Tool that produced the session (e.g. claude_code, codex)' }),
    total_messages: z.int32(),
    published: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url(),
  })
  .meta({ description: 'Representation of an agent session returned in a list or after creation' })
  .meta({ ref: 'AgentSessionIndex' })

export type AgentSessionIndex = z.infer<typeof AgentSessionIndexSchema>

export const AgentSessionShowSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    slug: z.string(),
    title: z.string(),
    tool_name: z
      .string()
      .meta({ description: 'Tool that produced the session (e.g. claude_code, codex)' }),
    total_messages: z.int32(),
    curated_count: z
      .int32()
      .meta({ description: 'Number of curated messages selected for display' }),
    published: z.boolean(),
    metadata: z
      .object({})
      .nullable()
      .meta({ description: 'Session metadata (tool-specific)' })
      .exactOptional(),
    messages: z.array(z.object({})).meta({ description: 'All normalized messages in the session' }),
    slices: z.array(z.object({})).meta({ description: 'Named slices grouping message ranges' }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    url: z.url(),
  })
  .meta({
    description: 'Full representation of an agent session including messages and curation data',
  })
  .meta({ ref: 'AgentSessionShow' })

export type AgentSessionShow = z.infer<typeof AgentSessionShowSchema>

export const PollOptionSchema = z
  .object({
    type_of: z.literal('poll_option').meta({ description: 'Resource discriminator' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    markdown: z.string().nullable().meta({ description: 'Option text in markdown' }),
    processed_html: z.string().nullable().meta({ description: 'Option text rendered as HTML' }),
    position: z.int32().meta({ description: 'Display order within the poll' }),
    poll_votes_count: z.int32().meta({ description: 'Number of votes for this option' }),
    supplementary_text: z
      .string()
      .nullable()
      .meta({ description: 'Additional descriptive text for the option' })
      .exactOptional(),
  })
  .meta({ description: 'A single option within a poll' })
  .meta({ ref: 'PollOption' })

export type PollOption = z.infer<typeof PollOptionSchema>

export const PollSchema = z
  .object({
    type_of: z.literal('poll').meta({ description: 'Resource discriminator' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    prompt_markdown: z.string().nullable().meta({ description: 'Question text in markdown' }),
    prompt_html: z.string().nullable().meta({ description: 'Question text rendered as HTML' }),
    poll_type_of: z
      .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
      .meta({
        description: 'Poll question type: single_choice, multiple_choice, scale, or text_input',
      }),
    position: z.int32().meta({ description: 'Display order within the survey' }),
    poll_votes_count: z.int32().meta({ description: 'Total number of votes across all options' }),
    poll_skips_count: z.int32().meta({ description: 'Number of users who skipped this poll' }),
    poll_options_count: z.int32().meta({ description: 'Number of options in this poll' }),
    scale_min: z
      .int32()
      .nullable()
      .meta({ description: 'Minimum value for scale polls' })
      .exactOptional(),
    scale_max: z
      .int32()
      .nullable()
      .meta({ description: 'Maximum value for scale polls' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    poll_options: z
      .array(PollOptionSchema)
      .meta({ description: 'The available options for this poll' }),
  })
  .meta({ description: 'A poll (question) belonging to a survey or article' })
  .meta({ ref: 'Poll' })

export type Poll = z.infer<typeof PollSchema>

export const SurveySchema = z
  .object({
    type_of: z.literal('survey').meta({ description: 'Resource discriminator' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    title: z.string(),
    slug: z.string(),
    survey_type_of: z
      .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
      .meta({ description: 'Survey category' }),
    active: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the survey is currently active' })
      .exactOptional(),
    display_title: z.boolean().meta({ description: 'Whether to show the title to respondents' }),
    allow_resubmission: z
      .boolean()
      .meta({ description: 'Whether users can submit multiple times' }),
    daily_email_distributions: z
      .int32()
      .meta({ description: 'Daily email distributions count' })
      .exactOptional(),
    extra_email_context_paragraph: z
      .string()
      .nullable()
      .meta({ description: 'Optional context paragraph for emails' })
      .exactOptional(),
    target_response_count: z.int32().meta({ description: 'Target response count' }).exactOptional(),
    target_completion_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Target completion date in the future' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a survey' })
  .meta({ ref: 'Survey' })

export type Survey = z.infer<typeof SurveySchema>

export const SurveyWithPollsSchema = z
  .intersection(
    SurveySchema,
    z.object({
      polls: z
        .array(PollSchema)
        .meta({ description: 'All polls in the survey, ordered by position' }),
    }),
  )
  .meta({ description: 'Representation of a survey including its polls and poll options' })
  .meta({ ref: 'SurveyWithPolls' })

export type SurveyWithPolls = z.infer<typeof SurveyWithPollsSchema>

export const SurveyInputSchema = z
  .object({
    survey: z.object({
      title: z.string().meta({ description: 'Title of the survey' }).exactOptional(),
      survey_type_of: z
        .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
        .meta({ description: 'Survey category' })
        .exactOptional(),
      type_of: z
        .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
        .meta({ description: 'Survey category (alias of survey_type_of)' })
        .exactOptional(),
      active: z.boolean().meta({ description: 'Whether the survey is active' }).exactOptional(),
      display_title: z
        .boolean()
        .meta({ description: 'Whether to show the title to respondents' })
        .exactOptional(),
      allow_resubmission: z
        .boolean()
        .meta({ description: 'Whether users can submit multiple times' })
        .exactOptional(),
      daily_email_distributions: z
        .int32()
        .meta({ description: 'Daily email distributions count' })
        .exactOptional(),
      extra_email_context_paragraph: z
        .string()
        .nullable()
        .meta({ description: 'Optional context paragraph for emails' })
        .exactOptional(),
      target_response_count: z
        .int32()
        .meta({ description: 'Target response count' })
        .exactOptional(),
      target_completion_date: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Target completion date in the future' })
        .exactOptional(),
      polls: z
        .array(
          z.object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the poll to update, omit for new polls' })
              .exactOptional(),
            prompt_markdown: z
              .string()
              .meta({ description: 'Question text in markdown' })
              .exactOptional(),
            poll_type_of: z
              .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
              .meta({ description: 'Poll type' })
              .exactOptional(),
            type_of: z
              .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
              .meta({ description: 'Poll type (alias of poll_type_of)' })
              .exactOptional(),
            position: z
              .int32()
              .meta({ description: 'Display order within survey' })
              .exactOptional(),
            scale_min: z
              .int32()
              .meta({ description: 'Minimum value for scale polls' })
              .exactOptional(),
            scale_max: z
              .int32()
              .meta({ description: 'Maximum value for scale polls' })
              .exactOptional(),
            _destroy: z
              .boolean()
              .meta({ description: 'Set to true to destroy this poll' })
              .exactOptional(),
            poll_options: z
              .array(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'ID of the option to update, omit for new options' })
                    .exactOptional(),
                  markdown: z
                    .string()
                    .meta({ description: 'Option markdown text' })
                    .exactOptional(),
                  supplementary_text: z
                    .string()
                    .meta({ description: 'Optional supplementary text' })
                    .exactOptional(),
                  position: z
                    .int32()
                    .meta({ description: 'Display order within poll' })
                    .exactOptional(),
                  _destroy: z
                    .boolean()
                    .meta({ description: 'Set to true to destroy this option' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  })
  .meta({ description: 'Parameters for creating or updating a survey' })
  .meta({ ref: 'SurveyInput' })

export type SurveyInput = z.infer<typeof SurveyInputSchema>

export const PollVoteSchema = z
  .object({
    type_of: z.literal('poll_vote').meta({ description: 'Resource discriminator' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    poll_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    poll_option_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    user_email: z.email(),
    session_start: z.int32(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a single poll vote cast by a user' })
  .meta({ ref: 'PollVote' })

export type PollVote = z.infer<typeof PollVoteSchema>

export const PollTextResponseSchema = z
  .object({
    type_of: z.literal('poll_text_response').meta({ description: 'Resource discriminator' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    poll_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    user_email: z.email(),
    text_content: z.string(),
    session_start: z.int32(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a free-text response to a text-input poll' })
  .meta({ ref: 'PollTextResponse' })

export type PollTextResponse = z.infer<typeof PollTextResponseSchema>

export const TrendSchema = z
  .object({
    type_of: z.string(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    slug: z.string(),
    description: z.string().nullable().exactOptional(),
    key_questions: z.array(z.string()),
    score: z.float32(),
    articles_count: z.int32(),
    cover_image: z.url().nullable().exactOptional(),
    first_observed_at: z.iso.datetime({ offset: true }),
    last_observed_at: z.iso.datetime({ offset: true }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a trend' })
  .meta({ ref: 'Trend' })

export type Trend = z.infer<typeof TrendSchema>

export const ConceptDailyMetricSchema = z
  .object({
    date: z.iso.date(),
    articles_count: z.int(),
    comments_count: z.int(),
    page_views: z.int(),
    reactions_count: z.int(),
    popularity_score: z.float32(),
  })
  .meta({ description: 'Representation of daily metrics for a concept' })
  .meta({ ref: 'ConceptDailyMetric' })

export type ConceptDailyMetric = z.infer<typeof ConceptDailyMetricSchema>

export const ConceptSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    slug: z.string(),
    description: z.string().nullable().exactOptional(),
    parent_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    score: z.float32().exactOptional(),
    similarity_threshold: z.float32().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    daily_metrics: z.array(ConceptDailyMetricSchema).exactOptional(),
    top_articles: z
      .array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          title: z.string().exactOptional(),
          slug: z.string().exactOptional(),
          score: z.float32().exactOptional(),
          published_at: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Representation of a concept' })
  .meta({ ref: 'Concept' })

export type Concept = z.infer<typeof ConceptSchema>

export const RequestRedirectSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    original_url: z.string(),
    destination_url: z.string(),
    request_domain: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a request redirect' })
  .meta({ ref: 'RequestRedirect' })

export type RequestRedirect = z.infer<typeof RequestRedirectSchema>

export const BadgeSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    badge_image: z.object({ url: z.string().exactOptional() }).nullable().exactOptional(),
    credits_awarded: z.int().exactOptional(),
    allow_multiple_awards: z.boolean().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a badge' })
  .meta({ ref: 'Badge' })

export type Badge = z.infer<typeof BadgeSchema>

export const BadgeAchievementSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    badge_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    rewarding_context_message_markdown: z.string().nullable().exactOptional(),
    include_default_description: z.boolean().exactOptional(),
    metadata: z
      .looseObject({})
      .meta({ description: 'Key/value data supplied for context' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a badge achievement' })
  .meta({ ref: 'BadgeAchievement' })

export type BadgeAchievement = z.infer<typeof BadgeAchievementSchema>

export const RecommendedArticlesListSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    placement_area: z.string(),
    expires_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    article_ids: z.array(z.int()),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of a recommended articles list' })
  .meta({ ref: 'RecommendedArticlesList' })

export type RecommendedArticlesList = z.infer<typeof RecommendedArticlesListSchema>

export const SubforemSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    domain: z.string(),
    root: z.boolean(),
    name: z.string(),
    description: z.string(),
    logo_image_url: z.string(),
    cover_image_url: z.string(),
  })
  .meta({ description: 'Representation of a subforem' })
  .meta({ ref: 'Subforem' })

export type Subforem = z.infer<typeof SubforemSchema>

export const EventSummarySchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    membership_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    title: z.string(),
    event_name_slug: z.string(),
    event_variation_slug: z.string(),
    path: z.string(),
    description: z.string().nullable().exactOptional(),
    type_of: z.enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }),
    published: z.boolean(),
    primary_stream_url: z.string().nullable().exactOptional(),
    bg_color_hex: z.string().nullable().exactOptional(),
    cover_image_url: z.string().nullable().exactOptional(),
    banner_image_url: z.string().nullable().exactOptional(),
    status: z.enum(['live', 'upcoming', 'ended']),
    position: z.int().exactOptional(),
    role: z.string().nullable().exactOptional(),
    featured: z.boolean().exactOptional(),
  })
  .meta({ description: 'Compact event summary with hierarchy membership metadata' })
  .meta({ ref: 'EventSummary' })

export type EventSummary = z.infer<typeof EventSummarySchema>

export const EventScheduleSummarySchema = z
  .object({
    hero_state: z.enum(['live', 'upcoming', 'past', 'empty']),
    hero_sub_event: EventSummarySchema.nullable().exactOptional(),
    live_count: z.int(),
    upcoming_count: z.int(),
    past_count: z.int(),
    total_count: z.int(),
  })
  .meta({ description: 'Live and upcoming sub-event schedule summary for a parent event' })
  .meta({ ref: 'EventScheduleSummary' })

export type EventScheduleSummary = z.infer<typeof EventScheduleSummarySchema>

export const EventMembershipSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    parent_event_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    child_event_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    position: z.int(),
    role: z.string().nullable().exactOptional(),
    featured: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    child_event: z
      .object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        title: z.string().exactOptional(),
        event_name_slug: z.string().exactOptional(),
        event_variation_slug: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().nullable().exactOptional(),
        type_of: z
          .enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'])
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        published: z.boolean().exactOptional(),
        primary_stream_url: z.string().nullable().exactOptional(),
        bg_color_hex: z.string().nullable().exactOptional(),
        cover_image_url: z.string().nullable().exactOptional(),
        banner_image_url: z.string().nullable().exactOptional(),
        status: z.enum(['live', 'upcoming', 'ended']).exactOptional(),
      })
      .nullable()
      .exactOptional(),
  })
  .meta({ description: 'Many-to-many parent/child relationship between two events' })
  .meta({ ref: 'EventMembership' })

export type EventMembership = z.infer<typeof EventMembershipSchema>

export const EventMembershipInputSchema = z
  .object({
    event_membership: z.object({
      child_event_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      position: z
        .int()
        .meta({
          description:
            'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
        })
        .exactOptional(),
      role: z.string().max(64).nullable().exactOptional(),
      featured: z.boolean().default(false).exactOptional(),
    }),
  })
  .meta({ description: 'Parameters to attach or update a sub-event membership' })
  .meta({ ref: 'EventMembershipInput' })

export type EventMembershipInput = z.infer<typeof EventMembershipInputSchema>

export const EventMembershipsResponseSchema = z
  .object({
    event_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    hero_state: z.enum(['live', 'upcoming', 'past', 'empty']),
    hero_sub_event: EventSummarySchema.nullable().exactOptional(),
    live_sub_events: z.array(EventSummarySchema),
    upcoming_sub_events: z.array(EventSummarySchema),
    past_sub_events: z.array(EventSummarySchema),
    sub_events: z.array(EventSummarySchema),
    parent_events: z.array(EventSummarySchema),
  })
  .meta({ description: 'Full hierarchy and categorized sub-event schedule for an event' })
  .meta({ ref: 'EventMembershipsResponse' })

export type EventMembershipsResponse = z.infer<typeof EventMembershipsResponseSchema>

export const EventSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    title: z.string(),
    event_name_slug: z.string(),
    event_variation_slug: z.string(),
    description: z.string().nullable().exactOptional(),
    full_details: z
      .string()
      .nullable()
      .meta({
        description: 'Full text dump of all event details, intended for agent and API consumption.',
      })
      .exactOptional(),
    type_of: z.enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }),
    published: z.boolean(),
    elevated: z.boolean().exactOptional(),
    priority_elevation: z.boolean().exactOptional(),
    allow_articles: z.boolean().exactOptional(),
    primary_stream_url: z.string().nullable().exactOptional(),
    bg_color_hex: z.string().nullable().exactOptional(),
    banner_image_url: z
      .string()
      .nullable()
      .meta({ description: 'Wide page banner image URL (1600x320, 5:1).' })
      .exactOptional(),
    social_image_url: z
      .string()
      .nullable()
      .meta({
        description: 'Social sharing (og:image) and event card image URL (1200x630, 1.91:1).',
      })
      .exactOptional(),
    broadcast_config: z
      .enum(['no_broadcast', 'tagged_broadcast', 'global_broadcast'])
      .exactOptional(),
    broadcast_ended_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    organization_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    page_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    data: z.object({}).nullable().exactOptional(),
    tags_array: z.array(z.string()).exactOptional(),
    cached_tag_list: z.string().nullable().exactOptional(),
    parent_event_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    sub_event_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    parent_events: z.array(EventSummarySchema).exactOptional(),
    sub_events: z.array(EventSummarySchema).exactOptional(),
    schedule: EventScheduleSummarySchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Representation of an event' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventInputSchema = z
  .object({
    event: z.object({
      title: z.string(),
      event_name_slug: z.string(),
      event_variation_slug: z.string(),
      description: z.string().nullable().exactOptional(),
      body_markdown: z.string().nullable().exactOptional(),
      full_details: z
        .string()
        .nullable()
        .meta({ description: 'Full text dump of all event details.' })
        .exactOptional(),
      primary_stream_url: z.string().nullable().exactOptional(),
      published: z.boolean().default(false).exactOptional(),
      elevated: z.boolean().default(false).exactOptional(),
      priority_elevation: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
        })
        .exactOptional(),
      allow_articles: z.boolean().default(false).exactOptional(),
      bg_color_hex: z.string().nullable().exactOptional(),
      start_time: z.iso.datetime({ offset: true }),
      end_time: z.iso.datetime({ offset: true }),
      type_of: z
        .enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'])
        .exactOptional(),
      organization_id: z.int().nullable().exactOptional(),
      cover_image: z
        .file()
        .nullable()
        .meta({
          description:
            'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
        })
        .exactOptional(),
      banner_image: z
        .file()
        .nullable()
        .meta({
          description: 'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
        })
        .exactOptional(),
      tag_list: z.string().nullable().exactOptional(),
      parent_event_ids: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .exactOptional(),
      sub_event_ids: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .exactOptional(),
      sub_event_memberships: z
        .array(
          z.object({
            child_event_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            position: z.int().exactOptional(),
            role: z.string().nullable().exactOptional(),
            featured: z.boolean().exactOptional(),
          }),
        )
        .exactOptional(),
      data: z.object({}).nullable().exactOptional(),
    }),
  })
  .meta({ description: 'Representation of an Event to be created/updated' })
  .meta({ ref: 'EventInput' })

export type EventInput = z.infer<typeof EventInputSchema>

export const PageParamParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    )
    .default(1),
)
export const PerPageParam10to1000ParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    )
    .default(10),
)
export const PerPageParam24to1000ParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    )
    .default(24),
)
export const PerPageParam30to1000ParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    )
    .default(30),
)
export const PerPageParam30to100ParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(100),
    )
    .default(30),
)
export const PerPageParam80to1000ParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    )
    .default(80),
)
export const ListingCategoryParamParamsSchema = resolver(z.string())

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
