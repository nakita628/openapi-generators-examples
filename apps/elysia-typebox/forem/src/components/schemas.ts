import { t } from 'elysia'

export const ImageUrlSchema = t.Object(
  { url: t.String({ format: 'url' }) },
  {
    description:
      "An image hosted by this Forem, usable in body_markdown or as an article's main_image",
  },
)

export const ArticleFlareTagSchema = t.Object(
  {
    name: t.Optional(t.String()),
    bg_color_hex: t.Optional(
      t.Union([t.String({ description: 'Background color (hexadecimal)' }), t.Null()]),
    ),
    text_color_hex: t.Optional(
      t.Union([t.String({ description: 'Text color (hexadecimal)' }), t.Null()]),
    ),
  },
  { description: 'Flare tag of the article' },
)

export const SharedUserSchema = t.Object(
  {
    name: t.Optional(t.String()),
    username: t.Optional(t.String()),
    twitter_username: t.Optional(t.Union([t.String(), t.Null()])),
    github_username: t.Optional(t.Union([t.String(), t.Null()])),
    website_url: t.Optional(t.Union([t.String({ format: 'url' }), t.Null()])),
    profile_image: t.Optional(t.String({ description: 'Profile image (640x640)' })),
    profile_image_90: t.Optional(t.String({ description: 'Profile image (90x90)' })),
  },
  { description: 'The resource creator' },
)

export const SharedOrganizationSchema = t.Object(
  {
    name: t.Optional(t.String()),
    username: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    profile_image: t.Optional(t.String({ format: 'url', description: 'Profile image (640x640)' })),
    profile_image_90: t.Optional(t.String({ format: 'url', description: 'Profile image (90x90)' })),
  },
  { description: 'The organization the resource belongs to' },
)

export const ArticleIndexSchema = t.Object(
  {
    type_of: t.String(),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    title: t.String(),
    description: t.String(),
    cover_image: t.Union([t.String({ format: 'url' }), t.Null()]),
    readable_publish_date: t.String(),
    social_image: t.String({ format: 'url' }),
    tag_list: t.Array(t.String()),
    tags: t.String(),
    slug: t.String(),
    path: t.String(),
    url: t.String({ format: 'url' }),
    canonical_url: t.String({ format: 'url' }),
    positive_reactions_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    public_reactions_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    created_at: t.Date(),
    edited_at: t.Union([t.Date(), t.Null()]),
    crossposted_at: t.Union([t.Date(), t.Null()]),
    published_at: t.Date(),
    last_comment_at: t.Date(),
    published_timestamp: t.Date({ description: 'Crossposting or published date time' }),
    reading_time_minutes: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Reading time, in minutes',
    }),
    ai_disclosure_level: t.Optional(
      t.UnionEnum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'], {
        description: 'Level of AI tooling usage disclosure',
        default: undefined,
      }),
    ),
    ai_disclosure_label: t.Optional(
      t.String({ description: 'Human-readable label of AI disclosure' }),
    ),
    user: SharedUserSchema,
    flare_tag: t.Optional(ArticleFlareTagSchema),
    organization: t.Optional(SharedOrganizationSchema),
  },
  { description: 'Representation of an article or post returned in a list' },
)

export const VideoArticleSchema = t.Object(
  {
    type_of: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    cloudinary_video_url: t.Optional(t.String()),
    title: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    video_duration_in_minutes: t.Optional(t.String()),
    video_source_url: t.Optional(t.String()),
    user: t.Optional(
      t.Object({ name: t.Optional(t.String()) }, { description: 'Author of the article' }),
    ),
  },
  { description: 'Representation of an Article with video' },
)

export const ArticleSchema = t.Object(
  {
    article: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        body_markdown: t.Optional(t.String()),
        published: t.Optional(t.Boolean({ default: false })),
        series: t.Optional(t.Union([t.String(), t.Null()])),
        main_image: t.Optional(t.Union([t.String(), t.Null()])),
        canonical_url: t.Optional(t.Union([t.String(), t.Null()])),
        description: t.Optional(t.String()),
        tags: t.Optional(
          t.Array(t.String(), { description: 'Up to 4 tags, as an array of strings' }),
        ),
        organization_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        ai_disclosure_level: t.Optional(
          t.UnionEnum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'], {
            description: 'Level of AI tooling usage disclosure',
            default: undefined,
          }),
        ),
      }),
    ),
  },
  { description: 'Representation of an Article to be created/updated' },
)

export const OrganizationSchema = t.Object(
  {
    type_of: t.Optional(t.String()),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    twitter_username: t.Optional(t.String()),
    github_username: t.Optional(t.String()),
    url: t.Optional(t.String()),
    location: t.Optional(t.String()),
    joined_at: t.Optional(t.String()),
    tech_stack: t.Optional(t.String()),
    tag_line: t.Optional(t.Union([t.String(), t.Null()])),
    story: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'Representation of an Organization' },
)

export const FollowedTagSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Tag id' }),
    name: t.String(),
    points: t.Number({ format: 'float' }),
  },
  { description: 'Representation of a followed tag' },
)

export const TagSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Tag id' }),
    ),
    name: t.Optional(t.String()),
    bg_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
    text_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
    short_summary: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'Representation of a tag' },
)

export const ExtendedTagSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Tag id' }),
    name: t.String(),
    pretty_name: t.Union([t.String(), t.Null()]),
    short_summary: t.Union([t.String(), t.Null()]),
    supported: t.Boolean(),
    wiki_body_markdown: t.Union([t.String(), t.Null()]),
    context_note_instructions: t.Union([t.String(), t.Null()]),
    bg_color_hex: t.Union([t.String(), t.Null()]),
    text_color_hex: t.Union([t.String(), t.Null()]),
  },
  {
    description: 'Representation of a tag with its editable fields, returned when a tag is updated',
  },
)

export const PageSchema = t.Object(
  {
    title: t.String({ description: 'Title of the page' }),
    slug: t.String({
      description: 'Used to link to this page in URLs, must be unique and URL-safe',
    }),
    description: t.String({
      description: 'For internal use, helps similar pages from one another',
    }),
    body_markdown: t.Optional(
      t.Union([t.String({ description: 'The text (in markdown) of the ad (required)' }), t.Null()]),
    ),
    body_json: t.Optional(
      t.Union([t.String({ description: 'For JSON pages, the JSON body' }), t.Null()]),
    ),
    body_html: t.Optional(
      t.Union([
        t.String({
          description: 'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
        }),
        t.Null(),
      ]),
    ),
    is_top_level_path: t.Optional(
      t.Boolean({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      }),
    ),
    social_image: t.Optional(t.Union([t.Object({}), t.Null()])),
    organization_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The ID of the organization the page belongs to, if any',
        }),
        t.Null(),
      ]),
    ),
    event_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The ID of the event the page belongs to, if any',
        }),
        t.Null(),
      ]),
    ),
    position: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display order position for organization pages',
      }),
    ),
    show_in_navigation: t.Optional(
      t.Boolean({
        description:
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
        default: true,
      }),
    ),
    template: t.UnionEnum(
      ['contained', 'full_within_layout', 'nav_bar_included', 'json', 'css', 'txt', 'embed_html'],
      { description: 'Controls what kind of layout the page is rendered in', default: 'contained' },
    ),
  },
  { description: 'Representation of a page object' },
)

export const SharedPodcastSchema = t.Object(
  {
    title: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    image_url: t.Optional(t.String({ format: 'url', description: 'Podcast image url' })),
  },
  { description: 'The podcast that the resource belongs to' },
)

export const PodcastEpisodeIndexSchema = t.Object(
  {
    type_of: t.String(),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    class_name: t.String(),
    path: t.String(),
    title: t.String(),
    image_url: t.String({
      format: 'url',
      description: 'Podcast episode image url or podcast image url',
    }),
    podcast: SharedPodcastSchema,
  },
  { description: 'Representation of a podcast episode returned in a list' },
)

export const ProfileImageSchema = t.Object(
  {
    type_of: t.Optional(t.String({ description: 'Return profile_image' })),
    image_of: t.Optional(
      t.String({
        description: 'Determines the type of the profile image owner (user or organization)',
      }),
    ),
    profile_image: t.Optional(t.String({ description: 'Profile image (640x640)' })),
    profile_image_90: t.Optional(t.String({ description: 'Profile image (90x90)' })),
  },
  { description: 'A profile image object' },
)

export const UserSchema = t.Object(
  {
    type_of: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    twitter_username: t.Optional(t.String()),
    github_username: t.Optional(t.String()),
    website_url: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    joined_at: t.Optional(t.String()),
    profile_image: t.Optional(t.String()),
  },
  { description: 'The representation of a user returned in a list' },
)

export const ExtendedUserSchema = t.Object(
  {
    type_of: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    twitter_username: t.Optional(t.String()),
    github_username: t.Optional(t.String()),
    email: t.Optional(
      t.Union([
        t.String({
          description:
            'Email (requires authentication and if user allows displaying email on their profile) or nil',
        }),
        t.Null(),
      ]),
    ),
    website_url: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    joined_at: t.Optional(t.String()),
    profile_image: t.Optional(t.String()),
    badge_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'ids of the badges awarded to the user',
      }),
    ),
  },
  { description: 'The representation of a user' },
)

export const MyUserSchema = t.Object(
  {
    type_of: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    twitter_username: t.Optional(t.String()),
    github_username: t.Optional(t.String()),
    email: t.Optional(
      t.Union([
        t.String({
          description:
            "Authenticated user's own email address, always returned regardless of display_email_on_profile setting",
        }),
        t.Null(),
      ]),
    ),
    website_url: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    joined_at: t.Optional(t.String()),
    profile_image: t.Optional(t.String()),
    badge_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'ids of the badges awarded to the user',
      }),
    ),
    followers_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'The representation of a user when accessed by themselves' },
)

export const CommentSchema = t.Object(
  {
    type_of: t.Optional(t.String()),
    id_code: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    image_url: t.Optional(t.String({ format: 'url', description: 'Podcast image url' })),
    ai_disclosure_level: t.Optional(
      t.UnionEnum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'], {
        description: 'Level of AI tooling usage disclosure',
        default: undefined,
      }),
    ),
    ai_disclosure_label: t.Optional(
      t.String({ description: 'Human-readable label of AI disclosure' }),
    ),
  },
  { description: 'A Comment on an Article or Podcast Episode' },
)

export const UserInviteParamSchema = t.Object(
  { email: t.Optional(t.String()), name: t.Optional(t.Union([t.String(), t.Null()])) },
  { description: 'User invite parameters' },
)

export const BillboardSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of the Billboard' }),
    ),
    name: t.String({ description: 'For internal use, helps distinguish ads from one another' }),
    body_markdown: t.String({ description: 'The text (in markdown) of the ad (required)' }),
    approved: t.Optional(
      t.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    published: t.Optional(
      t.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Date({
          description:
            'Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.',
        }),
        t.Null(),
      ]),
    ),
    organization_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Identifies the organization to which the ad belongs',
        }),
        t.Null(),
      ]),
    ),
    creator_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Identifies the user who created the ad.',
        }),
        t.Null(),
      ]),
    ),
    placement_area: t.UnionEnum(
      [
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
      ],
      {
        description: 'Identifies which area of site layout the ad can appear in',
        default: undefined,
      },
    ),
    tag_list: t.Optional(
      t.String({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' }),
    ),
    exclude_article_ids: t.Optional(
      t.Union([
        t.String({
          description:
            'Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs',
        }),
        t.Null(),
      ]),
    ),
    audience_segment_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Specifies a specific audience segment who will see this billboard',
      }),
    ),
    audience_segment_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)',
          default: undefined,
        },
      ),
    ),
    target_geolocations: t.Optional(
      t.Array(t.String(), {
        description:
          'Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)',
      }),
    ),
    display_to: t.Optional(
      t.UnionEnum(['all', 'logged_in', 'logged_out'], {
        description: 'Potentially limits visitors to whom the ad is visible',
        default: 'all',
      }),
    ),
    render_mode: t.Optional(
      t.UnionEnum(['forem_markdown', 'raw'], {
        description: 'Controls whether body_markdown is rendered as Forem Markdown or raw HTML',
        default: 'forem_markdown',
      }),
    ),
    isolate_content: t.Optional(
      t.Boolean({
        description:
          'When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox',
        default: false,
      }),
    ),
    type_of: t.Optional(
      t.UnionEnum(['in_house', 'community', 'external'], {
        description:
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
        default: 'in_house',
      }),
    ),
  },
  { description: 'Billboard, aka Widget, ex. Display Ad' },
)

export const BillboardCampaignSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of the BillboardCampaign' }),
    ),
    name: t.String({ description: 'The campaign name (required)' }),
    organization_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Optional organization that owns the campaign',
        }),
        t.Null(),
      ]),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Date({
          description: 'Timestamp when the campaign expires and its billboards are taken down',
        }),
        t.Null(),
      ]),
    ),
    max_impressions_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Total impression cap across the campaign's billboards (0 means no cap)",
      }),
    ),
    max_clicks_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Total click cap across the campaign's billboards (0 means no cap)",
      }),
    ),
    ideal_daily_impressions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Target daily impressions for automated 10-minute titration (0 disables pacing)',
      }),
    ),
    delivery_throttle_rate: t.Optional(
      t.Number({
        description:
          'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
      }),
    ),
    created_at: t.Optional(t.Date()),
    updated_at: t.Optional(t.Date()),
  },
  {
    description:
      'Groups billboards that share delivery caps, an end date, and ideal daily impression pacing',
  },
)

export const SegmentSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The ID of the segment' })),
    type_of: t.Optional(
      t.Literal('manual', {
        description: 'Marks the segment as manually managed (other types are internal)',
        default: 'manual',
      }),
    ),
    user_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current number of users in the segment',
      }),
    ),
  },
  { description: 'A manually managed audience segment' },
)

export const SegmentUserIdsSchema = t.Object({
  user_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { maxItems: 10000 })),
})

export const AgentSessionIndexSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    slug: t.String(),
    title: t.String(),
    tool_name: t.String({
      description: 'Tool that produced the session (e.g. claude_code, codex)',
    }),
    total_messages: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    published: t.Boolean(),
    created_at: t.Date(),
    updated_at: t.Optional(t.Date()),
    url: t.String({ format: 'url' }),
  },
  { description: 'Representation of an agent session returned in a list or after creation' },
)

export const AgentSessionShowSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    slug: t.String(),
    title: t.String(),
    tool_name: t.String({
      description: 'Tool that produced the session (e.g. claude_code, codex)',
    }),
    total_messages: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    curated_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of curated messages selected for display',
    }),
    published: t.Boolean(),
    metadata: t.Optional(
      t.Union([t.Object({}, { description: 'Session metadata (tool-specific)' }), t.Null()]),
    ),
    messages: t.Array(t.Object({}), { description: 'All normalized messages in the session' }),
    slices: t.Array(t.Object({}), { description: 'Named slices grouping message ranges' }),
    created_at: t.Date(),
    updated_at: t.Date(),
    url: t.String({ format: 'url' }),
  },
  { description: 'Full representation of an agent session including messages and curation data' },
)

export const PollOptionSchema = t.Object(
  {
    type_of: t.Literal('poll_option', { description: 'Resource discriminator' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    markdown: t.Union([t.String({ description: 'Option text in markdown' }), t.Null()]),
    processed_html: t.Union([t.String({ description: 'Option text rendered as HTML' }), t.Null()]),
    position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Display order within the poll',
    }),
    poll_votes_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of votes for this option',
    }),
    supplementary_text: t.Optional(
      t.Union([t.String({ description: 'Additional descriptive text for the option' }), t.Null()]),
    ),
  },
  { description: 'A single option within a poll' },
)

export const PollSchema = t.Object(
  {
    type_of: t.Literal('poll', { description: 'Resource discriminator' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    prompt_markdown: t.Union([t.String({ description: 'Question text in markdown' }), t.Null()]),
    prompt_html: t.Union([t.String({ description: 'Question text rendered as HTML' }), t.Null()]),
    poll_type_of: t.UnionEnum(['single_choice', 'multiple_choice', 'scale', 'text_input'], {
      description: 'Poll question type: single_choice, multiple_choice, scale, or text_input',
      default: undefined,
    }),
    position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Display order within the survey',
    }),
    poll_votes_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of votes across all options',
    }),
    poll_skips_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of users who skipped this poll',
    }),
    poll_options_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of options in this poll',
    }),
    scale_min: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Minimum value for scale polls',
        }),
        t.Null(),
      ]),
    ),
    scale_max: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum value for scale polls',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Date(),
    updated_at: t.Date(),
    poll_options: t.Array(PollOptionSchema, { description: 'The available options for this poll' }),
  },
  { description: 'A poll (question) belonging to a survey or article' },
)

export const SurveySchema = t.Object(
  {
    type_of: t.Literal('survey', { description: 'Resource discriminator' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    title: t.String(),
    slug: t.String(),
    survey_type_of: t.UnionEnum(['community_pulse', 'industry', 'fun', 'beta_testing'], {
      description: 'Survey category',
      default: undefined,
    }),
    active: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the survey is currently active' }), t.Null()]),
    ),
    display_title: t.Boolean({ description: 'Whether to show the title to respondents' }),
    allow_resubmission: t.Boolean({ description: 'Whether users can submit multiple times' }),
    daily_email_distributions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Daily email distributions count',
      }),
    ),
    extra_email_context_paragraph: t.Optional(
      t.Union([t.String({ description: 'Optional context paragraph for emails' }), t.Null()]),
    ),
    target_response_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Target response count',
      }),
    ),
    target_completion_date: t.Optional(
      t.Union([t.Date({ description: 'Target completion date in the future' }), t.Null()]),
    ),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { description: 'Representation of a survey' },
)

export const SurveyWithPollsSchema = t.Intersect(
  [
    SurveySchema,
    t.Object({
      polls: t.Array(PollSchema, { description: 'All polls in the survey, ordered by position' }),
    }),
  ],
  { description: 'Representation of a survey including its polls and poll options' },
)

export const SurveyInputSchema = t.Object(
  {
    survey: t.Object({
      title: t.Optional(t.String({ description: 'Title of the survey' })),
      survey_type_of: t.Optional(
        t.UnionEnum(['community_pulse', 'industry', 'fun', 'beta_testing'], {
          description: 'Survey category',
          default: undefined,
        }),
      ),
      type_of: t.Optional(
        t.UnionEnum(['community_pulse', 'industry', 'fun', 'beta_testing'], {
          description: 'Survey category (alias of survey_type_of)',
          default: undefined,
        }),
      ),
      active: t.Optional(t.Boolean({ description: 'Whether the survey is active' })),
      display_title: t.Optional(
        t.Boolean({ description: 'Whether to show the title to respondents' }),
      ),
      allow_resubmission: t.Optional(
        t.Boolean({ description: 'Whether users can submit multiple times' }),
      ),
      daily_email_distributions: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Daily email distributions count',
        }),
      ),
      extra_email_context_paragraph: t.Optional(
        t.Union([t.String({ description: 'Optional context paragraph for emails' }), t.Null()]),
      ),
      target_response_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Target response count',
        }),
      ),
      target_completion_date: t.Optional(
        t.Union([t.Date({ description: 'Target completion date in the future' }), t.Null()]),
      ),
      polls: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'ID of the poll to update, omit for new polls',
              }),
            ),
            prompt_markdown: t.Optional(t.String({ description: 'Question text in markdown' })),
            poll_type_of: t.Optional(
              t.UnionEnum(['single_choice', 'multiple_choice', 'scale', 'text_input'], {
                description: 'Poll type',
                default: undefined,
              }),
            ),
            type_of: t.Optional(
              t.UnionEnum(['single_choice', 'multiple_choice', 'scale', 'text_input'], {
                description: 'Poll type (alias of poll_type_of)',
                default: undefined,
              }),
            ),
            position: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Display order within survey',
              }),
            ),
            scale_min: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Minimum value for scale polls',
              }),
            ),
            scale_max: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Maximum value for scale polls',
              }),
            ),
            _destroy: t.Optional(t.Boolean({ description: 'Set to true to destroy this poll' })),
            poll_options: t.Optional(
              t.Array(
                t.Object({
                  id: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      description: 'ID of the option to update, omit for new options',
                    }),
                  ),
                  markdown: t.Optional(t.String({ description: 'Option markdown text' })),
                  supplementary_text: t.Optional(
                    t.String({ description: 'Optional supplementary text' }),
                  ),
                  position: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'Display order within poll',
                    }),
                  ),
                  _destroy: t.Optional(
                    t.Boolean({ description: 'Set to true to destroy this option' }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  },
  { description: 'Parameters for creating or updating a survey' },
)

export const PollVoteSchema = t.Object(
  {
    type_of: t.Literal('poll_vote', { description: 'Resource discriminator' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    poll_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    poll_option_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_email: t.String({ format: 'email' }),
    session_start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    created_at: t.Date(),
  },
  { description: 'Representation of a single poll vote cast by a user' },
)

export const PollTextResponseSchema = t.Object(
  {
    type_of: t.Literal('poll_text_response', { description: 'Resource discriminator' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    poll_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_email: t.String({ format: 'email' }),
    text_content: t.String(),
    session_start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    created_at: t.Date(),
  },
  { description: 'Representation of a free-text response to a text-input poll' },
)

export const TrendSchema = t.Object(
  {
    type_of: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    name: t.String(),
    slug: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    key_questions: t.Array(t.String()),
    score: t.Number({ format: 'float' }),
    articles_count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    cover_image: t.Optional(t.Union([t.String({ format: 'url' }), t.Null()])),
    first_observed_at: t.Date(),
    last_observed_at: t.Date(),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { description: 'Representation of a trend' },
)

export const ConceptDailyMetricSchema = t.Object(
  {
    date: t.Date(),
    articles_count: t.Integer({ maximum: 9007199254740991 }),
    comments_count: t.Integer({ maximum: 9007199254740991 }),
    page_views: t.Integer({ maximum: 9007199254740991 }),
    reactions_count: t.Integer({ maximum: 9007199254740991 }),
    popularity_score: t.Number({ format: 'float' }),
  },
  { description: 'Representation of daily metrics for a concept' },
)

export const ConceptSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    name: t.String(),
    slug: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    parent_id: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    score: t.Optional(t.Number({ format: 'float' })),
    similarity_threshold: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    created_at: t.Date(),
    updated_at: t.Date(),
    daily_metrics: t.Optional(t.Array(ConceptDailyMetricSchema)),
    top_articles: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          title: t.Optional(t.String()),
          slug: t.Optional(t.String()),
          score: t.Optional(t.Number({ format: 'float' })),
          published_at: t.Optional(t.Date()),
        }),
      ),
    ),
  },
  { description: 'Representation of a concept' },
)

export const RequestRedirectSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    original_url: t.String(),
    destination_url: t.String(),
    request_domain: t.String(),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { description: 'Representation of a request redirect' },
)

export const BadgeSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    title: t.String(),
    slug: t.String(),
    description: t.String(),
    badge_image: t.Optional(t.Union([t.Object({ url: t.Optional(t.String()) }), t.Null()])),
    credits_awarded: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    allow_multiple_awards: t.Optional(t.Boolean()),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { description: 'Representation of a badge' },
)

export const BadgeAchievementSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    badge_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    rewarding_context_message_markdown: t.Optional(t.Union([t.String(), t.Null()])),
    include_default_description: t.Optional(t.Boolean()),
    metadata: t.Optional(t.Object({}, { description: 'Key/value data supplied for context' })),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { description: 'Representation of a badge achievement' },
)

export const RecommendedArticlesListSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    name: t.String(),
    placement_area: t.String(),
    expires_at: t.Optional(t.Union([t.Date(), t.Null()])),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    article_ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { description: 'Representation of a recommended articles list' },
)

export const SubforemSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    domain: t.String(),
    root: t.Boolean(),
    name: t.String(),
    description: t.String(),
    logo_image_url: t.String(),
    cover_image_url: t.String(),
  },
  { description: 'Representation of a subforem' },
)

export const EventSummarySchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membership_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    title: t.String(),
    event_name_slug: t.String(),
    event_variation_slug: t.String(),
    path: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    type_of: t.UnionEnum(
      ['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'],
      { default: undefined },
    ),
    start_time: t.Date(),
    end_time: t.Date(),
    published: t.Boolean(),
    primary_stream_url: t.Optional(t.Union([t.String(), t.Null()])),
    bg_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
    cover_image_url: t.Optional(t.Union([t.String(), t.Null()])),
    banner_image_url: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.UnionEnum(['live', 'upcoming', 'ended'], { default: undefined }),
    position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    role: t.Optional(t.Union([t.String(), t.Null()])),
    featured: t.Optional(t.Boolean()),
  },
  { description: 'Compact event summary with hierarchy membership metadata' },
)

export const EventScheduleSummarySchema = t.Object(
  {
    hero_state: t.UnionEnum(['live', 'upcoming', 'past', 'empty'], { default: undefined }),
    hero_sub_event: t.Optional(EventSummarySchema),
    live_count: t.Integer({ maximum: 9007199254740991 }),
    upcoming_count: t.Integer({ maximum: 9007199254740991 }),
    past_count: t.Integer({ maximum: 9007199254740991 }),
    total_count: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Live and upcoming sub-event schedule summary for a parent event' },
)

export const EventMembershipSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    parent_event_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    child_event_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    position: t.Integer({ maximum: 9007199254740991 }),
    role: t.Optional(t.Union([t.String(), t.Null()])),
    featured: t.Boolean(),
    created_at: t.Date(),
    updated_at: t.Date(),
    child_event: t.Optional(
      t.Union([
        t.Object({
          id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          title: t.Optional(t.String()),
          event_name_slug: t.Optional(t.String()),
          event_variation_slug: t.Optional(t.String()),
          path: t.Optional(t.String()),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          type_of: t.Optional(
            t.UnionEnum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'], {
              default: undefined,
            }),
          ),
          start_time: t.Optional(t.Date()),
          end_time: t.Optional(t.Date()),
          published: t.Optional(t.Boolean()),
          primary_stream_url: t.Optional(t.Union([t.String(), t.Null()])),
          bg_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
          cover_image_url: t.Optional(t.Union([t.String(), t.Null()])),
          banner_image_url: t.Optional(t.Union([t.String(), t.Null()])),
          status: t.Optional(t.UnionEnum(['live', 'upcoming', 'ended'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Many-to-many parent/child relationship between two events' },
)

export const EventMembershipInputSchema = t.Object(
  {
    event_membership: t.Object({
      child_event_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      position: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
        }),
      ),
      role: t.Optional(t.Union([t.String({ maxLength: 64 }), t.Null()])),
      featured: t.Optional(t.Boolean({ default: false })),
    }),
  },
  { description: 'Parameters to attach or update a sub-event membership' },
)

export const EventMembershipsResponseSchema = t.Object(
  {
    event_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    hero_state: t.UnionEnum(['live', 'upcoming', 'past', 'empty'], { default: undefined }),
    hero_sub_event: t.Optional(EventSummarySchema),
    live_sub_events: t.Array(EventSummarySchema),
    upcoming_sub_events: t.Array(EventSummarySchema),
    past_sub_events: t.Array(EventSummarySchema),
    sub_events: t.Array(EventSummarySchema),
    parent_events: t.Array(EventSummarySchema),
  },
  { description: 'Full hierarchy and categorized sub-event schedule for an event' },
)

export const EventSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    title: t.String(),
    event_name_slug: t.String(),
    event_variation_slug: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    full_details: t.Optional(
      t.Union([
        t.String({
          description:
            'Full text dump of all event details, intended for agent and API consumption.',
        }),
        t.Null(),
      ]),
    ),
    type_of: t.UnionEnum(
      ['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'],
      { default: undefined },
    ),
    start_time: t.Date(),
    end_time: t.Date(),
    published: t.Boolean(),
    elevated: t.Optional(t.Boolean()),
    priority_elevation: t.Optional(t.Boolean()),
    allow_articles: t.Optional(t.Boolean()),
    primary_stream_url: t.Optional(t.Union([t.String(), t.Null()])),
    bg_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
    banner_image_url: t.Optional(
      t.Union([t.String({ description: 'Wide page banner image URL (1600x320, 5:1).' }), t.Null()]),
    ),
    social_image_url: t.Optional(
      t.Union([
        t.String({
          description: 'Social sharing (og:image) and event card image URL (1200x630, 1.91:1).',
        }),
        t.Null(),
      ]),
    ),
    broadcast_config: t.Optional(
      t.UnionEnum(['no_broadcast', 'tagged_broadcast', 'global_broadcast'], { default: undefined }),
    ),
    broadcast_ended_at: t.Optional(t.Union([t.Date(), t.Null()])),
    user_id: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    organization_id: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    page_id: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    data: t.Optional(t.Union([t.Object({}), t.Null()])),
    tags_array: t.Optional(t.Array(t.String())),
    cached_tag_list: t.Optional(t.Union([t.String(), t.Null()])),
    parent_event_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ),
    sub_event_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    parent_events: t.Optional(t.Array(EventSummarySchema)),
    sub_events: t.Optional(t.Array(EventSummarySchema)),
    schedule: t.Optional(EventScheduleSummarySchema),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { description: 'Representation of an event' },
)

export const EventInputSchema = t.Object(
  {
    event: t.Object({
      title: t.String(),
      event_name_slug: t.String(),
      event_variation_slug: t.String(),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      body_markdown: t.Optional(t.Union([t.String(), t.Null()])),
      full_details: t.Optional(
        t.Union([t.String({ description: 'Full text dump of all event details.' }), t.Null()]),
      ),
      primary_stream_url: t.Optional(t.Union([t.String(), t.Null()])),
      published: t.Optional(t.Boolean({ default: false })),
      elevated: t.Optional(t.Boolean({ default: false })),
      priority_elevation: t.Optional(
        t.Boolean({
          description:
            'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
          default: false,
        }),
      ),
      allow_articles: t.Optional(t.Boolean({ default: false })),
      bg_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
      start_time: t.Date(),
      end_time: t.Date(),
      type_of: t.Optional(
        t.UnionEnum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'], {
          default: undefined,
        }),
      ),
      organization_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      cover_image: t.Optional(
        t.Union([
          t.File({
            description:
              'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
          }),
          t.Null(),
        ]),
      ),
      banner_image: t.Optional(
        t.Union([
          t.File({
            description: 'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
          }),
          t.Null(),
        ]),
      ),
      tag_list: t.Optional(t.Union([t.String(), t.Null()])),
      parent_event_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      ),
      sub_event_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
      sub_event_memberships: t.Optional(
        t.Array(
          t.Object({
            child_event_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
            position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            role: t.Optional(t.Union([t.String(), t.Null()])),
            featured: t.Optional(t.Boolean()),
          }),
        ),
      ),
      data: t.Optional(t.Union([t.Object({}), t.Null()])),
    }),
  },
  { description: 'Representation of an Event to be created/updated' },
)
