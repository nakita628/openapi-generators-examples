import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ArticleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        article: v.object({
          body_markdown: v.optional(v.string()),
          canonical_url: v.optional(v.nullable(v.string())),
          description: v.optional(v.string()),
          main_image: v.optional(v.nullable(v.string())),
          organization_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          published: v.optional(v.boolean(), false),
          series: v.optional(v.nullable(v.string())),
          tags: v.optional(v.string()),
          title: v.optional(v.string()),
        }),
      }),
    ),
    v.description('Representation of an Article to be created/updated'),
  ),
  v.metadata({ ref: 'Article' }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ArticleFlareTagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bg_color_hex: v.pipe(
          v.nullable(v.string()),
          v.description('Background color (hexadecimal)'),
        ),
        name: v.string(),
        text_color_hex: v.pipe(v.nullable(v.string()), v.description('Text color (hexadecimal)')),
      }),
    ),
    v.description('Flare tag of the article'),
  ),
  v.metadata({ ref: 'ArticleFlareTag' }),
)

export type ArticleFlareTag = v.InferOutput<typeof ArticleFlareTagSchema>

export const SharedOrganizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.string(),
        profile_image: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('Profile image (640x640)'),
        ),
        profile_image_90: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('Profile image (90x90)'),
        ),
        slug: v.string(),
        username: v.string(),
      }),
    ),
    v.description('The organization the resource belongs to'),
  ),
  v.metadata({ ref: 'SharedOrganization' }),
)

export type SharedOrganization = v.InferOutput<typeof SharedOrganizationSchema>

export const SharedUserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        github_username: v.nullable(v.string()),
        name: v.string(),
        profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
        profile_image_90: v.pipe(v.string(), v.description('Profile image (90x90)')),
        twitter_username: v.nullable(v.string()),
        username: v.string(),
        website_url: v.nullable(v.pipe(v.string(), v.url())),
      }),
    ),
    v.description('The resource creator'),
  ),
  v.metadata({ ref: 'SharedUser' }),
)

export type SharedUser = v.InferOutput<typeof SharedUserSchema>

export const ArticleIndexSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        canonical_url: v.pipe(v.string(), v.url()),
        cover_image: v.nullable(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        description: v.string(),
        edited_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        flare_tag: v.optional(ArticleFlareTagSchema),
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        last_comment_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        organization: v.optional(SharedOrganizationSchema),
        path: v.string(),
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
        published_at: v.pipe(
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
        readable_publish_date: v.string(),
        reading_time_minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Reading time, in minutes'),
        ),
        slug: v.string(),
        social_image: v.pipe(v.string(), v.url()),
        tag_list: v.array(v.string()),
        tags: v.string(),
        title: v.string(),
        type_of: v.string(),
        url: v.pipe(v.string(), v.url()),
        user: SharedUserSchema,
      }),
      v.check((input) => ['comments_count'].every((key) => key in input)),
    ),
    v.description('Representation of an article or post returned in a list'),
  ),
  v.metadata({ ref: 'ArticleIndex' }),
)

export type ArticleIndex = v.InferOutput<typeof ArticleIndexSchema>

export const CommentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        id_code: v.string(),
        image_url: v.pipe(v.pipe(v.string(), v.url()), v.description('Podcast image url')),
        type_of: v.string(),
      }),
    ),
    v.description('A Comment on an Article or Podcast Episode'),
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const FollowedTagSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FollowedTag' }),
)

export type FollowedTag = v.InferOutput<typeof FollowedTagSchema>

export const OrganizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        github_username: v.string(),
        joined_at: v.string(),
        location: v.string(),
        name: v.string(),
        story: v.nullable(v.string()),
        summary: v.string(),
        tag_line: v.nullable(v.string()),
        tech_stack: v.string(),
        twitter_username: v.string(),
        type_of: v.string(),
        url: v.string(),
        username: v.string(),
      }),
    ),
    v.description('Representation of an Organization'),
  ),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const PageSchema = v.pipe(
  v.pipe(
    v.object({
      body_json: v.optional(
        v.pipe(v.nullable(v.string()), v.description('For JSON pages, the JSON body')),
      ),
      body_markdown: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The text (in markdown) of the ad (required)'),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('For internal use, helps similar pages from one another'),
      ),
      is_top_level_path: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          ),
        ),
      ),
      slug: v.pipe(
        v.string(),
        v.description('Used to link to this page in URLs, must be unique and URL-safe'),
      ),
      social_image: v.optional(v.nullable(v.object({}))),
      template: v.pipe(
        v.optional(
          v.picklist(['contained', 'full_within_layout', 'nav_bar_included', 'json']),
          'contained',
        ),
        v.description('Controls what kind of layout the page is rendered in'),
      ),
      title: v.pipe(v.string(), v.description('Title of the page')),
    }),
    v.description('Representation of a page object'),
  ),
  v.metadata({ ref: 'Page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const SharedPodcastSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        image_url: v.pipe(v.pipe(v.string(), v.url()), v.description('Podcast image url')),
        slug: v.string(),
        title: v.string(),
      }),
    ),
    v.description('The podcast that the resource belongs to'),
  ),
  v.metadata({ ref: 'SharedPodcast' }),
)

export type SharedPodcast = v.InferOutput<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = v.pipe(
  v.pipe(
    v.object({
      class_name: v.string(),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      image_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Podcast episode image url or podcast image url'),
      ),
      path: v.string(),
      podcast: SharedPodcastSchema,
      title: v.string(),
      type_of: v.string(),
    }),
    v.description('Representation of a podcast episode returned in a list'),
  ),
  v.metadata({ ref: 'PodcastEpisodeIndex' }),
)

export type PodcastEpisodeIndex = v.InferOutput<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        image_of: v.pipe(
          v.string(),
          v.description('Determines the type of the profile image owner (user or organization)'),
        ),
        profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
        profile_image_90: v.pipe(v.string(), v.description('Profile image (90x90)')),
        type_of: v.pipe(v.string(), v.description('Return profile_image')),
      }),
    ),
    v.description('A profile image object'),
  ),
  v.metadata({ ref: 'ProfileImage' }),
)

export type ProfileImage = v.InferOutput<typeof ProfileImageSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bg_color_hex: v.nullable(v.string()),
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
        text_color_hex: v.nullable(v.string()),
      }),
    ),
    v.description('Representation of a tag'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        github_username: v.string(),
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
        joined_at: v.string(),
        location: v.nullable(v.string()),
        name: v.string(),
        profile_image: v.string(),
        summary: v.nullable(v.string()),
        twitter_username: v.string(),
        type_of: v.string(),
        username: v.string(),
        website_url: v.nullable(v.string()),
      }),
    ),
    v.description('The representation of a user'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserInviteParamSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ email: v.string(), name: v.nullable(v.string()) })),
    v.description('User invite parameters'),
  ),
  v.metadata({ ref: 'UserInviteParam' }),
)

export type UserInviteParam = v.InferOutput<typeof UserInviteParamSchema>

export const VideoArticleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudinary_video_url: v.string(),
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
        title: v.string(),
        type_of: v.string(),
        user: v.pipe(
          v.partial(v.object({ name: v.string() })),
          v.description('Author of the article'),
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
        video_duration_in_minutes: v.string(),
        video_source_url: v.string(),
      }),
    ),
    v.description('Representation of an Article with video'),
  ),
  v.metadata({ ref: 'VideoArticle' }),
)

export type VideoArticle = v.InferOutput<typeof VideoArticleSchema>

export const ListingCategoryParamParamsSchema = resolver(v.string())
export const PageParamParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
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
)
export const PerPageParam10to1000ParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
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
)
export const PerPageParam24to1000ParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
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
)
export const PerPageParam30to100ParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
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
  ),
)
export const PerPageParam30to1000ParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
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
)
export const PerPageParam80to1000ParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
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
  ),
)

export const ApiKeySecurityScheme = {
  description:
    'API Key authentication.\n\nAuthentication for some endpoints, like write operations on the\nArticles API require a DEV API key.\n\nAll authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.\n\n### Getting an API key\n\nTo obtain one, please follow these steps:\n\n  - visit https://dev.to/settings/extensions\n  - in the "DEV API Keys" section create a new key by adding a\n    description and clicking on "Generate API Key"\n\n    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)\n\n  - You\'ll see the newly generated key in the same view\n    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
}
