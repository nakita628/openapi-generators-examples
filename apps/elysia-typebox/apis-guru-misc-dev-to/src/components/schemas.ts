import { t } from 'elysia'

export const ArticleSchema = t.Object(
  {
    article: t.Optional(
      t.Object({
        body_markdown: t.Optional(t.String()),
        canonical_url: t.Optional(t.Union([t.String(), t.Null()])),
        description: t.Optional(t.String()),
        main_image: t.Optional(t.Union([t.String(), t.Null()])),
        organization_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        published: t.Optional(t.Boolean({ default: false })),
        series: t.Optional(t.Union([t.String(), t.Null()])),
        tags: t.Optional(t.String()),
        title: t.Optional(t.String()),
      }),
    ),
  },
  { description: 'Representation of an Article to be created/updated' },
)

export const ArticleFlareTagSchema = t.Object(
  {
    bg_color_hex: t.Optional(
      t.Union([t.String({ description: 'Background color (hexadecimal)' }), t.Null()]),
    ),
    name: t.Optional(t.String()),
    text_color_hex: t.Optional(
      t.Union([t.String({ description: 'Text color (hexadecimal)' }), t.Null()]),
    ),
  },
  { description: 'Flare tag of the article' },
)

export const SharedOrganizationSchema = t.Object(
  {
    name: t.Optional(t.String()),
    profile_image: t.Optional(t.String({ format: 'url', description: 'Profile image (640x640)' })),
    profile_image_90: t.Optional(t.String({ format: 'url', description: 'Profile image (90x90)' })),
    slug: t.Optional(t.String()),
    username: t.Optional(t.String()),
  },
  { description: 'The organization the resource belongs to' },
)

export const SharedUserSchema = t.Object(
  {
    github_username: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.String()),
    profile_image: t.Optional(t.String({ description: 'Profile image (640x640)' })),
    profile_image_90: t.Optional(t.String({ description: 'Profile image (90x90)' })),
    twitter_username: t.Optional(t.Union([t.String(), t.Null()])),
    username: t.Optional(t.String()),
    website_url: t.Optional(t.Union([t.String({ format: 'url' }), t.Null()])),
  },
  { description: 'The resource creator' },
)

export const ArticleIndexSchema = t.Object(
  {
    canonical_url: t.String({ format: 'url' }),
    cover_image: t.Union([t.String({ format: 'url' }), t.Null()]),
    created_at: t.Date(),
    crossposted_at: t.Union([t.Date(), t.Null()]),
    description: t.String(),
    edited_at: t.Union([t.Date(), t.Null()]),
    flare_tag: t.Optional(ArticleFlareTagSchema),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    last_comment_at: t.Date(),
    organization: t.Optional(SharedOrganizationSchema),
    path: t.String(),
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
    published_at: t.Date(),
    published_timestamp: t.Date({ description: 'Crossposting or published date time' }),
    readable_publish_date: t.String(),
    reading_time_minutes: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Reading time, in minutes',
    }),
    slug: t.String(),
    social_image: t.String({ format: 'url' }),
    tag_list: t.Array(t.String()),
    tags: t.String(),
    title: t.String(),
    type_of: t.String(),
    url: t.String({ format: 'url' }),
    user: SharedUserSchema,
  },
  { description: 'Representation of an article or post returned in a list' },
)

export const CommentSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    id_code: t.Optional(t.String()),
    image_url: t.Optional(t.String({ format: 'url', description: 'Podcast image url' })),
    type_of: t.Optional(t.String()),
  },
  { description: 'A Comment on an Article or Podcast Episode' },
)

export const FollowedTagSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Tag id' }),
    name: t.String(),
    points: t.Number({ format: 'float' }),
  },
  { description: 'Representation of a followed tag' },
)

export const OrganizationSchema = t.Object(
  {
    github_username: t.Optional(t.String()),
    joined_at: t.Optional(t.String()),
    location: t.Optional(t.String()),
    name: t.Optional(t.String()),
    story: t.Optional(t.Union([t.String(), t.Null()])),
    summary: t.Optional(t.String()),
    tag_line: t.Optional(t.Union([t.String(), t.Null()])),
    tech_stack: t.Optional(t.String()),
    twitter_username: t.Optional(t.String()),
    type_of: t.Optional(t.String()),
    url: t.Optional(t.String()),
    username: t.Optional(t.String()),
  },
  { description: 'Representation of an Organization' },
)

export const PageSchema = t.Object(
  {
    body_json: t.Optional(
      t.Union([t.String({ description: 'For JSON pages, the JSON body' }), t.Null()]),
    ),
    body_markdown: t.Optional(
      t.Union([t.String({ description: 'The text (in markdown) of the ad (required)' }), t.Null()]),
    ),
    description: t.String({
      description: 'For internal use, helps similar pages from one another',
    }),
    is_top_level_path: t.Optional(
      t.Boolean({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      }),
    ),
    slug: t.String({
      description: 'Used to link to this page in URLs, must be unique and URL-safe',
    }),
    social_image: t.Optional(t.Union([t.Object({}), t.Null()])),
    template: t.UnionEnum(['contained', 'full_within_layout', 'nav_bar_included', 'json'], {
      description: 'Controls what kind of layout the page is rendered in',
      default: 'contained',
    }),
    title: t.String({ description: 'Title of the page' }),
  },
  { description: 'Representation of a page object' },
)

export const SharedPodcastSchema = t.Object(
  {
    image_url: t.Optional(t.String({ format: 'url', description: 'Podcast image url' })),
    slug: t.Optional(t.String()),
    title: t.Optional(t.String()),
  },
  { description: 'The podcast that the resource belongs to' },
)

export const PodcastEpisodeIndexSchema = t.Object(
  {
    class_name: t.String(),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    image_url: t.String({
      format: 'url',
      description: 'Podcast episode image url or podcast image url',
    }),
    path: t.String(),
    podcast: SharedPodcastSchema,
    title: t.String(),
    type_of: t.String(),
  },
  { description: 'Representation of a podcast episode returned in a list' },
)

export const ProfileImageSchema = t.Object(
  {
    image_of: t.Optional(
      t.String({
        description: 'Determines the type of the profile image owner (user or organization)',
      }),
    ),
    profile_image: t.Optional(t.String({ description: 'Profile image (640x640)' })),
    profile_image_90: t.Optional(t.String({ description: 'Profile image (90x90)' })),
    type_of: t.Optional(t.String({ description: 'Return profile_image' })),
  },
  { description: 'A profile image object' },
)

export const TagSchema = t.Object(
  {
    bg_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Tag id' }),
    ),
    name: t.Optional(t.String()),
    text_color_hex: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'Representation of a tag' },
)

export const UserSchema = t.Object(
  {
    github_username: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    joined_at: t.Optional(t.String()),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.String()),
    profile_image: t.Optional(t.String()),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    twitter_username: t.Optional(t.String()),
    type_of: t.Optional(t.String()),
    username: t.Optional(t.String()),
    website_url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'The representation of a user' },
)

export const UserInviteParamSchema = t.Object(
  { email: t.Optional(t.String()), name: t.Optional(t.Union([t.String(), t.Null()])) },
  { description: 'User invite parameters' },
)

export const VideoArticleSchema = t.Object(
  {
    cloudinary_video_url: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    title: t.Optional(t.String()),
    type_of: t.Optional(t.String()),
    user: t.Optional(
      t.Object({ name: t.Optional(t.String()) }, { description: 'Author of the article' }),
    ),
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    video_duration_in_minutes: t.Optional(t.String()),
    video_source_url: t.Optional(t.String()),
  },
  { description: 'Representation of an Article with video' },
)
