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

export const ArticleSchema = Type.Object(
  {
    article: Type.Optional(
      Type.Object({
        body_markdown: Type.Optional(Type.String()),
        canonical_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.String()),
        main_image: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        organization_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        published: Type.Optional(Type.Boolean({ default: false })),
        series: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tags: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Article', description: 'Representation of an Article to be created/updated' },
)

export type Article = Static<typeof ArticleSchema>

export const ArticleFlareTagSchema = Type.Object(
  {
    bg_color_hex: Type.Optional(
      Type.Union([Type.String({ description: 'Background color (hexadecimal)' }), Type.Null()]),
    ),
    name: Type.Optional(Type.String()),
    text_color_hex: Type.Optional(
      Type.Union([Type.String({ description: 'Text color (hexadecimal)' }), Type.Null()]),
    ),
  },
  { ref: 'ArticleFlareTag', description: 'Flare tag of the article' },
)

export type ArticleFlareTag = Static<typeof ArticleFlareTagSchema>

export const SharedOrganizationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String({ description: 'Profile image (640x640)' })),
    profile_image_90: Type.Optional(Type.String({ description: 'Profile image (90x90)' })),
    slug: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'SharedOrganization', description: 'The organization the resource belongs to' },
)

export type SharedOrganization = Static<typeof SharedOrganizationSchema>

export const SharedUserSchema = Type.Object(
  {
    github_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String({ description: 'Profile image (640x640)' })),
    profile_image_90: Type.Optional(Type.String({ description: 'Profile image (90x90)' })),
    twitter_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.String()),
    website_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SharedUser', description: 'The resource creator' },
)

export type SharedUser = Static<typeof SharedUserSchema>

export const ArticleIndexSchema = Type.Object(
  {
    canonical_url: Type.String(),
    cover_image: Type.Union([Type.String(), Type.Null()]),
    created_at: Type.String({ format: 'date-time' }),
    crossposted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    description: Type.String(),
    edited_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    flare_tag: Type.Optional(ArticleFlareTagSchema),
    id: Type.Integer(),
    last_comment_at: Type.String({ format: 'date-time' }),
    organization: Type.Optional(SharedOrganizationSchema),
    path: Type.String(),
    positive_reactions_count: Type.Integer(),
    public_reactions_count: Type.Integer(),
    published_at: Type.String({ format: 'date-time' }),
    published_timestamp: Type.String({
      format: 'date-time',
      description: 'Crossposting or published date time',
    }),
    readable_publish_date: Type.String(),
    reading_time_minutes: Type.Integer({ description: 'Reading time, in minutes' }),
    slug: Type.String(),
    social_image: Type.String(),
    tag_list: Type.Array(Type.String()),
    tags: Type.String(),
    title: Type.String(),
    type_of: Type.String(),
    url: Type.String(),
    user: SharedUserSchema,
    comments_count: Type.Unknown(),
  },
  { ref: 'ArticleIndex', description: 'Representation of an article or post returned in a list' },
)

export type ArticleIndex = Static<typeof ArticleIndexSchema>

export const CommentSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    id_code: Type.Optional(Type.String()),
    image_url: Type.Optional(Type.String({ description: 'Podcast image url' })),
    type_of: Type.Optional(Type.String()),
  },
  { ref: 'Comment', description: 'A Comment on an Article or Podcast Episode' },
)

export type Comment = Static<typeof CommentSchema>

export const FollowedTagSchema = Type.Object(
  { id: Type.Integer({ description: 'Tag id' }), name: Type.String(), points: Type.Number() },
  { ref: 'FollowedTag', description: 'Representation of a followed tag' },
)

export type FollowedTag = Static<typeof FollowedTagSchema>

export const OrganizationSchema = Type.Object(
  {
    github_username: Type.Optional(Type.String()),
    joined_at: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    story: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary: Type.Optional(Type.String()),
    tag_line: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tech_stack: Type.Optional(Type.String()),
    twitter_username: Type.Optional(Type.String()),
    type_of: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'Organization', description: 'Representation of an Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const PageSchema = Type.Object(
  {
    body_json: Type.Optional(
      Type.Union([Type.String({ description: 'For JSON pages, the JSON body' }), Type.Null()]),
    ),
    body_markdown: Type.Optional(
      Type.Union([
        Type.String({ description: 'The text (in markdown) of the ad (required)' }),
        Type.Null(),
      ]),
    ),
    description: Type.String({
      description: 'For internal use, helps similar pages from one another',
    }),
    is_top_level_path: Type.Optional(
      Type.Boolean({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      }),
    ),
    slug: Type.String({
      description: 'Used to link to this page in URLs, must be unique and URL-safe',
    }),
    social_image: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    template: Type.Optional(
      Type.Union(
        [
          Type.Literal('contained'),
          Type.Literal('full_within_layout'),
          Type.Literal('nav_bar_included'),
          Type.Literal('json'),
        ],
        {
          description: 'Controls what kind of layout the page is rendered in',
          default: 'contained',
        },
      ),
    ),
    title: Type.String({ description: 'Title of the page' }),
  },
  { ref: 'Page', description: 'Representation of a page object' },
)

export type Page = Static<typeof PageSchema>

export const SharedPodcastSchema = Type.Object(
  {
    image_url: Type.Optional(Type.String({ description: 'Podcast image url' })),
    slug: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'SharedPodcast', description: 'The podcast that the resource belongs to' },
)

export type SharedPodcast = Static<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = Type.Object(
  {
    class_name: Type.String(),
    id: Type.Integer(),
    image_url: Type.String({ description: 'Podcast episode image url or podcast image url' }),
    path: Type.String(),
    podcast: SharedPodcastSchema,
    title: Type.String(),
    type_of: Type.String(),
  },
  {
    ref: 'PodcastEpisodeIndex',
    description: 'Representation of a podcast episode returned in a list',
  },
)

export type PodcastEpisodeIndex = Static<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = Type.Object(
  {
    image_of: Type.Optional(
      Type.String({
        description: 'Determines the type of the profile image owner (user or organization)',
      }),
    ),
    profile_image: Type.Optional(Type.String({ description: 'Profile image (640x640)' })),
    profile_image_90: Type.Optional(Type.String({ description: 'Profile image (90x90)' })),
    type_of: Type.Optional(Type.String({ description: 'Return profile_image' })),
  },
  { ref: 'ProfileImage', description: 'A profile image object' },
)

export type ProfileImage = Static<typeof ProfileImageSchema>

export const TagSchema = Type.Object(
  {
    bg_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer({ description: 'Tag id' })),
    name: Type.Optional(Type.String()),
    text_color_hex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Tag', description: 'Representation of a tag' },
)

export type Tag = Static<typeof TagSchema>

export const UserSchema = Type.Object(
  {
    github_username: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    joined_at: Type.Optional(Type.String()),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String()),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    twitter_username: Type.Optional(Type.String()),
    type_of: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    website_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'User', description: 'The representation of a user' },
)

export type User = Static<typeof UserSchema>

export const UserInviteParamSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserInviteParam', description: 'User invite parameters' },
)

export type UserInviteParam = Static<typeof UserInviteParamSchema>

export const VideoArticleSchema = Type.Object(
  {
    cloudinary_video_url: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    type_of: Type.Optional(Type.String()),
    user: Type.Optional(
      Type.Object({ name: Type.Optional(Type.String()) }, { description: 'Author of the article' }),
    ),
    user_id: Type.Optional(Type.Integer()),
    video_duration_in_minutes: Type.Optional(Type.String()),
    video_source_url: Type.Optional(Type.String()),
  },
  { ref: 'VideoArticle', description: 'Representation of an Article with video' },
)

export type VideoArticle = Static<typeof VideoArticleSchema>

export const ListingCategoryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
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

export const ApiKeySecurityScheme = {
  description:
    'API Key authentication.\n\nAuthentication for some endpoints, like write operations on the\nArticles API require a DEV API key.\n\nAll authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.\n\n### Getting an API key\n\nTo obtain one, please follow these steps:\n\n  - visit https://dev.to/settings/extensions\n  - in the "DEV API Keys" section create a new key by adding a\n    description and clicking on "Generate API Key"\n\n    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)\n\n  - You\'ll see the newly generated key in the same view\n    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
}
