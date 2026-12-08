import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ImageUrlSchema = Type.Object(
  { url: Type.String() },
  {
    ref: 'ImageUrl',
    description:
      "An image hosted by this Forem, usable in body_markdown or as an article's main_image",
  },
)

export type ImageUrl = Static<typeof ImageUrlSchema>

export const ArticleFlareTagSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    bg_color_hex: Type.Optional(
      Type.Union([Type.String({ description: 'Background color (hexadecimal)' }), Type.Null()]),
    ),
    text_color_hex: Type.Optional(
      Type.Union([Type.String({ description: 'Text color (hexadecimal)' }), Type.Null()]),
    ),
  },
  { ref: 'ArticleFlareTag', description: 'Flare tag of the article' },
)

export type ArticleFlareTag = Static<typeof ArticleFlareTagSchema>

export const SharedUserSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    twitter_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    github_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    profile_image: Type.Optional(Type.String({ description: 'Profile image (640x640)' })),
    profile_image_90: Type.Optional(Type.String({ description: 'Profile image (90x90)' })),
  },
  { ref: 'SharedUser', description: 'The resource creator' },
)

export type SharedUser = Static<typeof SharedUserSchema>

export const SharedOrganizationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String({ description: 'Profile image (640x640)' })),
    profile_image_90: Type.Optional(Type.String({ description: 'Profile image (90x90)' })),
  },
  { ref: 'SharedOrganization', description: 'The organization the resource belongs to' },
)

export type SharedOrganization = Static<typeof SharedOrganizationSchema>

export const ArticleIndexSchema = Type.Object(
  {
    type_of: Type.String(),
    id: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    title: Type.String(),
    description: Type.String(),
    cover_image: Type.Union([Type.String(), Type.Null()]),
    readable_publish_date: Type.String(),
    social_image: Type.String(),
    tag_list: Type.Array(Type.String()),
    tags: Type.String(),
    slug: Type.String(),
    path: Type.String(),
    url: Type.String(),
    canonical_url: Type.String(),
    positive_reactions_count: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    public_reactions_count: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    created_at: Type.String({ format: 'date-time' }),
    edited_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    crossposted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    published_at: Type.String({ format: 'date-time' }),
    last_comment_at: Type.String({ format: 'date-time' }),
    published_timestamp: Type.String({
      format: 'date-time',
      description: 'Crossposting or published date time',
    }),
    reading_time_minutes: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Reading time, in minutes',
    }),
    ai_disclosure_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_disclosed'),
          Type.Literal('no_ai'),
          Type.Literal('some_ai'),
          Type.Literal('fully_autonomous'),
        ],
        { description: 'Level of AI tooling usage disclosure' },
      ),
    ),
    ai_disclosure_label: Type.Optional(
      Type.String({ description: 'Human-readable label of AI disclosure' }),
    ),
    user: SharedUserSchema,
    flare_tag: Type.Optional(ArticleFlareTagSchema),
    organization: Type.Optional(SharedOrganizationSchema),
    comments_count: Type.Unknown(),
  },
  { ref: 'ArticleIndex', description: 'Representation of an article or post returned in a list' },
)

export type ArticleIndex = Static<typeof ArticleIndexSchema>

export const VideoArticleSchema = Type.Object(
  {
    type_of: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.String()),
    cloudinary_video_url: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
    video_duration_in_minutes: Type.Optional(Type.String()),
    video_source_url: Type.Optional(Type.String()),
    user: Type.Optional(
      Type.Object({ name: Type.Optional(Type.String()) }, { description: 'Author of the article' }),
    ),
  },
  { ref: 'VideoArticle', description: 'Representation of an Article with video' },
)

export type VideoArticle = Static<typeof VideoArticleSchema>

export const ArticleSchema = Type.Object(
  {
    article: Type.Optional(
      Type.Object({
        title: Type.Optional(Type.String()),
        body_markdown: Type.Optional(Type.String()),
        published: Type.Optional(Type.Boolean({ default: false })),
        series: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        main_image: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        canonical_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.String()),
        tags: Type.Optional(
          Type.Array(Type.String(), { description: 'Up to 4 tags, as an array of strings' }),
        ),
        organization_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        ai_disclosure_level: Type.Optional(
          Type.Union(
            [
              Type.Literal('not_disclosed'),
              Type.Literal('no_ai'),
              Type.Literal('some_ai'),
              Type.Literal('fully_autonomous'),
            ],
            { description: 'Level of AI tooling usage disclosure' },
          ),
        ),
      }),
    ),
  },
  { ref: 'Article', description: 'Representation of an Article to be created/updated' },
)

export type Article = Static<typeof ArticleSchema>

export const OrganizationSchema = Type.Object(
  {
    type_of: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    twitter_username: Type.Optional(Type.String()),
    github_username: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    joined_at: Type.Optional(Type.String()),
    tech_stack: Type.Optional(Type.String()),
    tag_line: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    story: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Organization', description: 'Representation of an Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const FollowedTagSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Tag id' }),
    name: Type.String(),
    points: Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  },
  { ref: 'FollowedTag', description: 'Representation of a followed tag' },
)

export type FollowedTag = Static<typeof FollowedTagSchema>

export const TagSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Tag id' })),
    name: Type.Optional(Type.String()),
    bg_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    short_summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Tag', description: 'Representation of a tag' },
)

export type Tag = Static<typeof TagSchema>

export const ExtendedTagSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Tag id' }),
    name: Type.String(),
    pretty_name: Type.Union([Type.String(), Type.Null()]),
    short_summary: Type.Union([Type.String(), Type.Null()]),
    supported: Type.Boolean(),
    wiki_body_markdown: Type.Union([Type.String(), Type.Null()]),
    context_note_instructions: Type.Union([Type.String(), Type.Null()]),
    bg_color_hex: Type.Union([Type.String(), Type.Null()]),
    text_color_hex: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'ExtendedTag',
    description: 'Representation of a tag with its editable fields, returned when a tag is updated',
  },
)

export type ExtendedTag = Static<typeof ExtendedTagSchema>

export const PageSchema = Type.Object(
  {
    title: Type.String({ description: 'Title of the page' }),
    slug: Type.String({
      description: 'Used to link to this page in URLs, must be unique and URL-safe',
    }),
    description: Type.String({
      description: 'For internal use, helps similar pages from one another',
    }),
    body_markdown: Type.Optional(
      Type.Union([
        Type.String({ description: 'The text (in markdown) of the ad (required)' }),
        Type.Null(),
      ]),
    ),
    body_json: Type.Optional(
      Type.Union([Type.String({ description: 'For JSON pages, the JSON body' }), Type.Null()]),
    ),
    body_html: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
        }),
        Type.Null(),
      ]),
    ),
    is_top_level_path: Type.Optional(
      Type.Boolean({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      }),
    ),
    social_image: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    organization_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The ID of the organization the page belongs to, if any' }),
        Type.Null(),
      ]),
    ),
    event_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The ID of the event the page belongs to, if any' }),
        Type.Null(),
      ]),
    ),
    position: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display order position for organization pages',
      }),
    ),
    show_in_navigation: Type.Optional(
      Type.Boolean({
        description:
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
        default: true,
      }),
    ),
    template: Type.Optional(
      Type.Union(
        [
          Type.Literal('contained'),
          Type.Literal('full_within_layout'),
          Type.Literal('nav_bar_included'),
          Type.Literal('json'),
          Type.Literal('css'),
          Type.Literal('txt'),
          Type.Literal('embed_html'),
        ],
        {
          description: 'Controls what kind of layout the page is rendered in',
          default: 'contained',
        },
      ),
    ),
  },
  { ref: 'Page', description: 'Representation of a page object' },
)

export type Page = Static<typeof PageSchema>

export const SharedPodcastSchema = Type.Object(
  {
    title: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    image_url: Type.Optional(Type.String({ description: 'Podcast image url' })),
  },
  { ref: 'SharedPodcast', description: 'The podcast that the resource belongs to' },
)

export type SharedPodcast = Static<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = Type.Object(
  {
    type_of: Type.String(),
    id: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    class_name: Type.String(),
    path: Type.String(),
    title: Type.String(),
    image_url: Type.String({ description: 'Podcast episode image url or podcast image url' }),
    podcast: SharedPodcastSchema,
  },
  {
    ref: 'PodcastEpisodeIndex',
    description: 'Representation of a podcast episode returned in a list',
  },
)

export type PodcastEpisodeIndex = Static<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = Type.Object(
  {
    type_of: Type.Optional(Type.String({ description: 'Return profile_image' })),
    image_of: Type.Optional(
      Type.String({
        description: 'Determines the type of the profile image owner (user or organization)',
      }),
    ),
    profile_image: Type.Optional(Type.String({ description: 'Profile image (640x640)' })),
    profile_image_90: Type.Optional(Type.String({ description: 'Profile image (90x90)' })),
  },
  { ref: 'ProfileImage', description: 'A profile image object' },
)

export type ProfileImage = Static<typeof ProfileImageSchema>

export const UserSchema = Type.Object(
  {
    type_of: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    twitter_username: Type.Optional(Type.String()),
    github_username: Type.Optional(Type.String()),
    website_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    joined_at: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String()),
  },
  { ref: 'User', description: 'The representation of a user returned in a list' },
)

export type User = Static<typeof UserSchema>

export const ExtendedUserSchema = Type.Object(
  {
    type_of: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    twitter_username: Type.Optional(Type.String()),
    github_username: Type.Optional(Type.String()),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Email (requires authentication and if user allows displaying email on their profile) or nil',
        }),
        Type.Null(),
      ]),
    ),
    website_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    joined_at: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String()),
    badge_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'ids of the badges awarded to the user' }),
    ),
  },
  { ref: 'ExtendedUser', description: 'The representation of a user' },
)

export type ExtendedUser = Static<typeof ExtendedUserSchema>

export const MyUserSchema = Type.Object(
  {
    type_of: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    twitter_username: Type.Optional(Type.String()),
    github_username: Type.Optional(Type.String()),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Authenticated user's own email address, always returned regardless of display_email_on_profile setting",
        }),
        Type.Null(),
      ]),
    ),
    website_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    joined_at: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String()),
    badge_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'ids of the badges awarded to the user' }),
    ),
    followers_count: Type.Optional(Type.Integer()),
  },
  { ref: 'MyUser', description: 'The representation of a user when accessed by themselves' },
)

export type MyUser = Static<typeof MyUserSchema>

export const CommentSchema = Type.Object(
  {
    type_of: Type.Optional(Type.String()),
    id_code: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    image_url: Type.Optional(Type.String({ description: 'Podcast image url' })),
    ai_disclosure_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_disclosed'),
          Type.Literal('no_ai'),
          Type.Literal('some_ai'),
          Type.Literal('fully_autonomous'),
        ],
        { description: 'Level of AI tooling usage disclosure' },
      ),
    ),
    ai_disclosure_label: Type.Optional(
      Type.String({ description: 'Human-readable label of AI disclosure' }),
    ),
  },
  { ref: 'Comment', description: 'A Comment on an Article or Podcast Episode' },
)

export type Comment = Static<typeof CommentSchema>

export const UserInviteParamSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserInviteParam', description: 'User invite parameters' },
)

export type UserInviteParam = Static<typeof UserInviteParamSchema>

export const BillboardSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the Billboard' })),
    name: Type.String({ description: 'For internal use, helps distinguish ads from one another' }),
    body_markdown: Type.String({ description: 'The text (in markdown) of the ad (required)' }),
    approved: Type.Optional(
      Type.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    published: Type.Optional(
      Type.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.',
        }),
        Type.Null(),
      ]),
    ),
    organization_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Identifies the organization to which the ad belongs' }),
        Type.Null(),
      ]),
    ),
    creator_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Identifies the user who created the ad.' }),
        Type.Null(),
      ]),
    ),
    placement_area: Type.Union(
      [
        Type.Literal('sidebar_left'),
        Type.Literal('sidebar_left_2'),
        Type.Literal('sidebar_right'),
        Type.Literal('sidebar_right_second'),
        Type.Literal('sidebar_right_third'),
        Type.Literal('feed_first'),
        Type.Literal('feed_second'),
        Type.Literal('feed_third'),
        Type.Literal('home_hero'),
        Type.Literal('footer'),
        Type.Literal('page_fixed_bottom'),
        Type.Literal('post_fixed_bottom'),
        Type.Literal('post_body_bottom'),
        Type.Literal('post_body_bottom_secondary'),
        Type.Literal('post_sidebar'),
        Type.Literal('post_sidebar_secondary'),
        Type.Literal('post_comments'),
        Type.Literal('post_comments_secondary'),
        Type.Literal('post_comments_mid'),
        Type.Literal('digest_first'),
        Type.Literal('digest_second'),
        Type.Literal('external_feed'),
        Type.Literal('agent_post'),
        Type.Literal('agent_page'),
      ],
      { description: 'Identifies which area of site layout the ad can appear in' },
    ),
    tag_list: Type.Optional(
      Type.String({
        description: 'Tags on which this ad can be displayed (blank is all/any tags)',
      }),
    ),
    exclude_article_ids: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs',
        }),
        Type.Null(),
      ]),
    ),
    audience_segment_id: Type.Optional(
      Type.Integer({
        description: 'Specifies a specific audience segment who will see this billboard',
      }),
    ),
    audience_segment_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('manual'),
          Type.Literal('trusted'),
          Type.Literal('posted'),
          Type.Literal('no_posts_yet'),
          Type.Literal('dark_theme'),
          Type.Literal('light_theme'),
          Type.Literal('no_experience'),
          Type.Literal('experience1'),
          Type.Literal('experience2'),
          Type.Literal('experience3'),
          Type.Literal('experience4'),
          Type.Literal('experience5'),
        ],
        {
          description:
            'Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)',
        },
      ),
    ),
    target_geolocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)',
      }),
    ),
    display_to: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('logged_in'), Type.Literal('logged_out')], {
        description: 'Potentially limits visitors to whom the ad is visible',
        default: 'all',
      }),
    ),
    render_mode: Type.Optional(
      Type.Union([Type.Literal('forem_markdown'), Type.Literal('raw')], {
        description: 'Controls whether body_markdown is rendered as Forem Markdown or raw HTML',
        default: 'forem_markdown',
      }),
    ),
    isolate_content: Type.Optional(
      Type.Boolean({
        description:
          'When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox',
        default: false,
      }),
    ),
    type_of: Type.Optional(
      Type.Union([Type.Literal('in_house'), Type.Literal('community'), Type.Literal('external')], {
        description:
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
        default: 'in_house',
      }),
    ),
  },
  { ref: 'Billboard', description: 'Billboard, aka Widget, ex. Display Ad' },
)

export type Billboard = Static<typeof BillboardSchema>

export const BillboardCampaignSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the BillboardCampaign' })),
    name: Type.String({ description: 'The campaign name (required)' }),
    organization_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Optional organization that owns the campaign' }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the campaign expires and its billboards are taken down',
        }),
        Type.Null(),
      ]),
    ),
    max_impressions_count: Type.Optional(
      Type.Integer({
        description: "Total impression cap across the campaign's billboards (0 means no cap)",
      }),
    ),
    max_clicks_count: Type.Optional(
      Type.Integer({
        description: "Total click cap across the campaign's billboards (0 means no cap)",
      }),
    ),
    ideal_daily_impressions: Type.Optional(
      Type.Integer({
        description:
          'Target daily impressions for automated 10-minute titration (0 disables pacing)',
      }),
    ),
    delivery_throttle_rate: Type.Optional(
      Type.Number({
        description:
          'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'BillboardCampaign',
    description:
      'Groups billboards that share delivery caps, an end date, and ideal daily impression pacing',
  },
)

export type BillboardCampaign = Static<typeof BillboardCampaignSchema>

export const SegmentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the segment' })),
    type_of: Type.Optional(
      Type.Literal('manual', {
        description: 'Marks the segment as manually managed (other types are internal)',
        default: 'manual',
      }),
    ),
    user_count: Type.Optional(
      Type.Integer({ description: 'The current number of users in the segment' }),
    ),
  },
  { ref: 'Segment', description: 'A manually managed audience segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const SegmentUserIdsSchema = Type.Object(
  { user_ids: Type.Optional(Type.Array(Type.Integer(), { maxItems: 10000 })) },
  { ref: 'SegmentUserIds' },
)

export type SegmentUserIds = Static<typeof SegmentUserIdsSchema>

export const AgentSessionIndexSchema = Type.Object(
  {
    id: Type.Integer(),
    slug: Type.String(),
    title: Type.String(),
    tool_name: Type.String({
      description: 'Tool that produced the session (e.g. claude_code, codex)',
    }),
    total_messages: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    published: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.String(),
  },
  {
    ref: 'AgentSessionIndex',
    description: 'Representation of an agent session returned in a list or after creation',
  },
)

export type AgentSessionIndex = Static<typeof AgentSessionIndexSchema>

export const AgentSessionShowSchema = Type.Object(
  {
    id: Type.Integer(),
    slug: Type.String(),
    title: Type.String(),
    tool_name: Type.String({
      description: 'Tool that produced the session (e.g. claude_code, codex)',
    }),
    total_messages: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    curated_count: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of curated messages selected for display',
    }),
    published: Type.Boolean(),
    metadata: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Session metadata (tool-specific)' }),
        Type.Null(),
      ]),
    ),
    messages: Type.Array(Type.Object({}), {
      description: 'All normalized messages in the session',
    }),
    slices: Type.Array(Type.Object({}), { description: 'Named slices grouping message ranges' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    url: Type.String(),
  },
  {
    ref: 'AgentSessionShow',
    description: 'Full representation of an agent session including messages and curation data',
  },
)

export type AgentSessionShow = Static<typeof AgentSessionShowSchema>

export const PollOptionSchema = Type.Object(
  {
    type_of: Type.Literal('poll_option', { description: 'Resource discriminator' }),
    id: Type.Integer(),
    markdown: Type.Union([Type.String({ description: 'Option text in markdown' }), Type.Null()]),
    processed_html: Type.Union([
      Type.String({ description: 'Option text rendered as HTML' }),
      Type.Null(),
    ]),
    position: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Display order within the poll',
    }),
    poll_votes_count: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of votes for this option',
    }),
    supplementary_text: Type.Optional(
      Type.Union([
        Type.String({ description: 'Additional descriptive text for the option' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PollOption', description: 'A single option within a poll' },
)

export type PollOption = Static<typeof PollOptionSchema>

export const PollSchema = Type.Object(
  {
    type_of: Type.Literal('poll', { description: 'Resource discriminator' }),
    id: Type.Integer(),
    prompt_markdown: Type.Union([
      Type.String({ description: 'Question text in markdown' }),
      Type.Null(),
    ]),
    prompt_html: Type.Union([
      Type.String({ description: 'Question text rendered as HTML' }),
      Type.Null(),
    ]),
    poll_type_of: Type.Union(
      [
        Type.Literal('single_choice'),
        Type.Literal('multiple_choice'),
        Type.Literal('scale'),
        Type.Literal('text_input'),
      ],
      { description: 'Poll question type: single_choice, multiple_choice, scale, or text_input' },
    ),
    position: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Display order within the survey',
    }),
    poll_votes_count: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of votes across all options',
    }),
    poll_skips_count: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of users who skipped this poll',
    }),
    poll_options_count: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of options in this poll',
    }),
    scale_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Minimum value for scale polls',
        }),
        Type.Null(),
      ]),
    ),
    scale_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum value for scale polls',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    poll_options: Type.Array(PollOptionSchema, {
      description: 'The available options for this poll',
    }),
  },
  { ref: 'Poll', description: 'A poll (question) belonging to a survey or article' },
)

export type Poll = Static<typeof PollSchema>

export const SurveySchema = Type.Object(
  {
    type_of: Type.Literal('survey', { description: 'Resource discriminator' }),
    id: Type.Integer(),
    title: Type.String(),
    slug: Type.String(),
    survey_type_of: Type.Union(
      [
        Type.Literal('community_pulse'),
        Type.Literal('industry'),
        Type.Literal('fun'),
        Type.Literal('beta_testing'),
      ],
      { description: 'Survey category' },
    ),
    active: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the survey is currently active' }),
        Type.Null(),
      ]),
    ),
    display_title: Type.Boolean({ description: 'Whether to show the title to respondents' }),
    allow_resubmission: Type.Boolean({ description: 'Whether users can submit multiple times' }),
    daily_email_distributions: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Daily email distributions count',
      }),
    ),
    extra_email_context_paragraph: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional context paragraph for emails' }),
        Type.Null(),
      ]),
    ),
    target_response_count: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Target response count',
      }),
    ),
    target_completion_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Target completion date in the future' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Survey', description: 'Representation of a survey' },
)

export type Survey = Static<typeof SurveySchema>

export const SurveyWithPollsSchema = Type.Intersect(
  [
    SurveySchema,
    Type.Object({
      polls: Type.Array(PollSchema, {
        description: 'All polls in the survey, ordered by position',
      }),
    }),
  ],
  {
    ref: 'SurveyWithPolls',
    description: 'Representation of a survey including its polls and poll options',
  },
)

export type SurveyWithPolls = Static<typeof SurveyWithPollsSchema>

export const SurveyInputSchema = Type.Object(
  {
    survey: Type.Object({
      title: Type.Optional(Type.String({ description: 'Title of the survey' })),
      survey_type_of: Type.Optional(
        Type.Union(
          [
            Type.Literal('community_pulse'),
            Type.Literal('industry'),
            Type.Literal('fun'),
            Type.Literal('beta_testing'),
          ],
          { description: 'Survey category' },
        ),
      ),
      type_of: Type.Optional(
        Type.Union(
          [
            Type.Literal('community_pulse'),
            Type.Literal('industry'),
            Type.Literal('fun'),
            Type.Literal('beta_testing'),
          ],
          { description: 'Survey category (alias of survey_type_of)' },
        ),
      ),
      active: Type.Optional(Type.Boolean({ description: 'Whether the survey is active' })),
      display_title: Type.Optional(
        Type.Boolean({ description: 'Whether to show the title to respondents' }),
      ),
      allow_resubmission: Type.Optional(
        Type.Boolean({ description: 'Whether users can submit multiple times' }),
      ),
      daily_email_distributions: Type.Optional(
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Daily email distributions count',
        }),
      ),
      extra_email_context_paragraph: Type.Optional(
        Type.Union([
          Type.String({ description: 'Optional context paragraph for emails' }),
          Type.Null(),
        ]),
      ),
      target_response_count: Type.Optional(
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Target response count',
        }),
      ),
      target_completion_date: Type.Optional(
        Type.Union([
          Type.String({ format: 'date-time', description: 'Target completion date in the future' }),
          Type.Null(),
        ]),
      ),
      polls: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.Integer({ description: 'ID of the poll to update, omit for new polls' }),
            ),
            prompt_markdown: Type.Optional(
              Type.String({ description: 'Question text in markdown' }),
            ),
            poll_type_of: Type.Optional(
              Type.Union(
                [
                  Type.Literal('single_choice'),
                  Type.Literal('multiple_choice'),
                  Type.Literal('scale'),
                  Type.Literal('text_input'),
                ],
                { description: 'Poll type' },
              ),
            ),
            type_of: Type.Optional(
              Type.Union(
                [
                  Type.Literal('single_choice'),
                  Type.Literal('multiple_choice'),
                  Type.Literal('scale'),
                  Type.Literal('text_input'),
                ],
                { description: 'Poll type (alias of poll_type_of)' },
              ),
            ),
            position: Type.Optional(
              Type.Integer({
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Display order within survey',
              }),
            ),
            scale_min: Type.Optional(
              Type.Integer({
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Minimum value for scale polls',
              }),
            ),
            scale_max: Type.Optional(
              Type.Integer({
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Maximum value for scale polls',
              }),
            ),
            _destroy: Type.Optional(
              Type.Boolean({ description: 'Set to true to destroy this poll' }),
            ),
            poll_options: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.Integer({
                      description: 'ID of the option to update, omit for new options',
                    }),
                  ),
                  markdown: Type.Optional(Type.String({ description: 'Option markdown text' })),
                  supplementary_text: Type.Optional(
                    Type.String({ description: 'Optional supplementary text' }),
                  ),
                  position: Type.Optional(
                    Type.Integer({
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'Display order within poll',
                    }),
                  ),
                  _destroy: Type.Optional(
                    Type.Boolean({ description: 'Set to true to destroy this option' }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  },
  { ref: 'SurveyInput', description: 'Parameters for creating or updating a survey' },
)

export type SurveyInput = Static<typeof SurveyInputSchema>

export const PollVoteSchema = Type.Object(
  {
    type_of: Type.Literal('poll_vote', { description: 'Resource discriminator' }),
    id: Type.Integer(),
    poll_id: Type.Integer(),
    poll_option_id: Type.Integer(),
    user_id: Type.Integer(),
    user_email: Type.String({ format: 'email' }),
    session_start: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'PollVote', description: 'Representation of a single poll vote cast by a user' },
)

export type PollVote = Static<typeof PollVoteSchema>

export const PollTextResponseSchema = Type.Object(
  {
    type_of: Type.Literal('poll_text_response', { description: 'Resource discriminator' }),
    id: Type.Integer(),
    poll_id: Type.Integer(),
    user_id: Type.Integer(),
    user_email: Type.String({ format: 'email' }),
    text_content: Type.String(),
    session_start: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    created_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'PollTextResponse',
    description: 'Representation of a free-text response to a text-input poll',
  },
)

export type PollTextResponse = Static<typeof PollTextResponseSchema>

export const TrendSchema = Type.Object(
  {
    type_of: Type.String(),
    id: Type.Integer(),
    name: Type.String(),
    slug: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    key_questions: Type.Array(Type.String()),
    score: Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    articles_count: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    cover_image: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    first_observed_at: Type.String({ format: 'date-time' }),
    last_observed_at: Type.String({ format: 'date-time' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Trend', description: 'Representation of a trend' },
)

export type Trend = Static<typeof TrendSchema>

export const ConceptDailyMetricSchema = Type.Object(
  {
    date: Type.String({ format: 'date' }),
    articles_count: Type.Integer(),
    comments_count: Type.Integer(),
    page_views: Type.Integer(),
    reactions_count: Type.Integer(),
    popularity_score: Type.Number({
      minimum: -3.4028234663852886e38,
      maximum: 3.4028234663852886e38,
    }),
  },
  { ref: 'ConceptDailyMetric', description: 'Representation of daily metrics for a concept' },
)

export type ConceptDailyMetric = Static<typeof ConceptDailyMetricSchema>

export const ConceptSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String(),
    slug: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parent_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    score: Type.Optional(
      Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    similarity_threshold: Type.Optional(
      Type.Union([
        Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    daily_metrics: Type.Optional(Type.Array(ConceptDailyMetricSchema)),
    top_articles: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Integer()),
          title: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          score: Type.Optional(
            Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          published_at: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
  },
  { ref: 'Concept', description: 'Representation of a concept' },
)

export type Concept = Static<typeof ConceptSchema>

export const RequestRedirectSchema = Type.Object(
  {
    id: Type.Integer(),
    original_url: Type.String(),
    destination_url: Type.String(),
    request_domain: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'RequestRedirect', description: 'Representation of a request redirect' },
)

export type RequestRedirect = Static<typeof RequestRedirectSchema>

export const BadgeSchema = Type.Object(
  {
    id: Type.Integer(),
    title: Type.String(),
    slug: Type.String(),
    description: Type.String(),
    badge_image: Type.Optional(
      Type.Union([Type.Object({ url: Type.Optional(Type.String()) }), Type.Null()]),
    ),
    credits_awarded: Type.Optional(Type.Integer()),
    allow_multiple_awards: Type.Optional(Type.Boolean()),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Badge', description: 'Representation of a badge' },
)

export type Badge = Static<typeof BadgeSchema>

export const BadgeAchievementSchema = Type.Object(
  {
    id: Type.Integer(),
    user_id: Type.Integer(),
    badge_id: Type.Integer(),
    rewarding_context_message_markdown: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    include_default_description: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(Type.Any({ description: 'Key/value data supplied for context' })),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'BadgeAchievement', description: 'Representation of a badge achievement' },
)

export type BadgeAchievement = Static<typeof BadgeAchievementSchema>

export const RecommendedArticlesListSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String(),
    placement_area: Type.String(),
    expires_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    user_id: Type.Integer(),
    article_ids: Type.Array(Type.Integer()),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'RecommendedArticlesList', description: 'Representation of a recommended articles list' },
)

export type RecommendedArticlesList = Static<typeof RecommendedArticlesListSchema>

export const SubforemSchema = Type.Object(
  {
    id: Type.Integer(),
    domain: Type.String(),
    root: Type.Boolean(),
    name: Type.String(),
    description: Type.String(),
    logo_image_url: Type.String(),
    cover_image_url: Type.String(),
  },
  { ref: 'Subforem', description: 'Representation of a subforem' },
)

export type Subforem = Static<typeof SubforemSchema>

export const EventSummarySchema = Type.Object(
  {
    id: Type.Integer(),
    membership_id: Type.Optional(Type.Integer()),
    title: Type.String(),
    event_name_slug: Type.String(),
    event_variation_slug: Type.String(),
    path: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type_of: Type.Union([
      Type.Literal('live_stream'),
      Type.Literal('takeover'),
      Type.Literal('other'),
      Type.Literal('challenge'),
      Type.Literal('meetup'),
      Type.Literal('conference'),
    ]),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
    published: Type.Boolean(),
    primary_stream_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bg_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cover_image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    banner_image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Union([Type.Literal('live'), Type.Literal('upcoming'), Type.Literal('ended')]),
    position: Type.Optional(Type.Integer()),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    featured: Type.Optional(Type.Boolean()),
  },
  { ref: 'EventSummary', description: 'Compact event summary with hierarchy membership metadata' },
)

export type EventSummary = Static<typeof EventSummarySchema>

export const EventScheduleSummarySchema = Type.Object(
  {
    hero_state: Type.Union([
      Type.Literal('live'),
      Type.Literal('upcoming'),
      Type.Literal('past'),
      Type.Literal('empty'),
    ]),
    hero_sub_event: Type.Optional(Type.Union([EventSummarySchema, Type.Null()])),
    live_count: Type.Integer(),
    upcoming_count: Type.Integer(),
    past_count: Type.Integer(),
    total_count: Type.Integer(),
  },
  {
    ref: 'EventScheduleSummary',
    description: 'Live and upcoming sub-event schedule summary for a parent event',
  },
)

export type EventScheduleSummary = Static<typeof EventScheduleSummarySchema>

export const EventMembershipSchema = Type.Object(
  {
    id: Type.Integer(),
    parent_event_id: Type.Integer(),
    child_event_id: Type.Integer(),
    position: Type.Integer(),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    featured: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    child_event: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(Type.Integer()),
          title: Type.Optional(Type.String()),
          event_name_slug: Type.Optional(Type.String()),
          event_variation_slug: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          type_of: Type.Optional(
            Type.Union([
              Type.Literal('live_stream'),
              Type.Literal('takeover'),
              Type.Literal('other'),
              Type.Literal('challenge'),
              Type.Literal('meetup'),
              Type.Literal('conference'),
            ]),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          published: Type.Optional(Type.Boolean()),
          primary_stream_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          bg_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          cover_image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          banner_image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          status: Type.Optional(
            Type.Union([Type.Literal('live'), Type.Literal('upcoming'), Type.Literal('ended')]),
          ),
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EventMembership',
    description: 'Many-to-many parent/child relationship between two events',
  },
)

export type EventMembership = Static<typeof EventMembershipSchema>

export const EventMembershipInputSchema = Type.Object(
  {
    event_membership: Type.Object({
      child_event_id: Type.Optional(Type.Integer()),
      position: Type.Optional(
        Type.Integer({
          description:
            'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
        }),
      ),
      role: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
      featured: Type.Optional(Type.Boolean({ default: false })),
    }),
  },
  {
    ref: 'EventMembershipInput',
    description: 'Parameters to attach or update a sub-event membership',
  },
)

export type EventMembershipInput = Static<typeof EventMembershipInputSchema>

export const EventMembershipsResponseSchema = Type.Object(
  {
    event_id: Type.Integer(),
    hero_state: Type.Union([
      Type.Literal('live'),
      Type.Literal('upcoming'),
      Type.Literal('past'),
      Type.Literal('empty'),
    ]),
    hero_sub_event: Type.Optional(Type.Union([EventSummarySchema, Type.Null()])),
    live_sub_events: Type.Array(EventSummarySchema),
    upcoming_sub_events: Type.Array(EventSummarySchema),
    past_sub_events: Type.Array(EventSummarySchema),
    sub_events: Type.Array(EventSummarySchema),
    parent_events: Type.Array(EventSummarySchema),
  },
  {
    ref: 'EventMembershipsResponse',
    description: 'Full hierarchy and categorized sub-event schedule for an event',
  },
)

export type EventMembershipsResponse = Static<typeof EventMembershipsResponseSchema>

export const EventSchema = Type.Object(
  {
    id: Type.Integer(),
    title: Type.String(),
    event_name_slug: Type.String(),
    event_variation_slug: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    full_details: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Full text dump of all event details, intended for agent and API consumption.',
        }),
        Type.Null(),
      ]),
    ),
    type_of: Type.Union([
      Type.Literal('live_stream'),
      Type.Literal('takeover'),
      Type.Literal('other'),
      Type.Literal('challenge'),
      Type.Literal('meetup'),
      Type.Literal('conference'),
    ]),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
    published: Type.Boolean(),
    elevated: Type.Optional(Type.Boolean()),
    priority_elevation: Type.Optional(Type.Boolean()),
    allow_articles: Type.Optional(Type.Boolean()),
    primary_stream_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bg_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    banner_image_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'Wide page banner image URL (1600x320, 5:1).' }),
        Type.Null(),
      ]),
    ),
    social_image_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Social sharing (og:image) and event card image URL (1200x630, 1.91:1).',
        }),
        Type.Null(),
      ]),
    ),
    broadcast_config: Type.Optional(
      Type.Union([
        Type.Literal('no_broadcast'),
        Type.Literal('tagged_broadcast'),
        Type.Literal('global_broadcast'),
      ]),
    ),
    broadcast_ended_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    user_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    organization_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    page_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    tags_array: Type.Optional(Type.Array(Type.String())),
    cached_tag_list: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parent_event_ids: Type.Optional(Type.Array(Type.Integer())),
    sub_event_ids: Type.Optional(Type.Array(Type.Integer())),
    parent_events: Type.Optional(Type.Array(EventSummarySchema)),
    sub_events: Type.Optional(Type.Array(EventSummarySchema)),
    schedule: Type.Optional(EventScheduleSummarySchema),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Event', description: 'Representation of an event' },
)

export type Event = Static<typeof EventSchema>

export const EventInputSchema = Type.Object(
  {
    event: Type.Object({
      title: Type.String(),
      event_name_slug: Type.String(),
      event_variation_slug: Type.String(),
      description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      body_markdown: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      full_details: Type.Optional(
        Type.Union([
          Type.String({ description: 'Full text dump of all event details.' }),
          Type.Null(),
        ]),
      ),
      primary_stream_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      published: Type.Optional(Type.Boolean({ default: false })),
      elevated: Type.Optional(Type.Boolean({ default: false })),
      priority_elevation: Type.Optional(
        Type.Boolean({
          description:
            'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
          default: false,
        }),
      ),
      allow_articles: Type.Optional(Type.Boolean({ default: false })),
      bg_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      start_time: Type.String({ format: 'date-time' }),
      end_time: Type.String({ format: 'date-time' }),
      type_of: Type.Optional(
        Type.Union([
          Type.Literal('live_stream'),
          Type.Literal('takeover'),
          Type.Literal('other'),
          Type.Literal('challenge'),
          Type.Literal('meetup'),
          Type.Literal('conference'),
        ]),
      ),
      organization_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      cover_image: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
          }),
          Type.Null(),
        ]),
      ),
      banner_image: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
          }),
          Type.Null(),
        ]),
      ),
      tag_list: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      parent_event_ids: Type.Optional(Type.Array(Type.Integer())),
      sub_event_ids: Type.Optional(Type.Array(Type.Integer())),
      sub_event_memberships: Type.Optional(
        Type.Array(
          Type.Object({
            child_event_id: Type.Integer(),
            position: Type.Optional(Type.Integer()),
            role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            featured: Type.Optional(Type.Boolean()),
          }),
        ),
      ),
      data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    }),
  },
  { ref: 'EventInput', description: 'Representation of an Event to be created/updated' },
)

export type EventInput = Static<typeof EventInputSchema>

export const PageParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PerPageParam10to1000ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PerPageParam24to1000ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PerPageParam30to1000ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PerPageParam30to100ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PerPageParam80to1000ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '80' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ListingCategoryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
