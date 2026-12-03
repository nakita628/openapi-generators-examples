import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArticleSchema = type({
  'article?': type({
    'body_markdown?': 'string',
    'canonical_url?': 'string | null',
    'description?': 'string',
    'main_image?': 'string | null',
    'organization_id?': 'number.integer | null',
    'published?': 'boolean',
    'series?': 'string | null',
    'tags?': 'string',
    'title?': 'string',
  }),
})
  .describe('Representation of an Article to be created/updated')
  .configure({ ref: 'Article' })

export type Article = typeof ArticleSchema.infer

export const ArticleFlareTagSchema = type({
  'bg_color_hex?': type('string | null').describe('Background color (hexadecimal)'),
  'name?': 'string',
  'text_color_hex?': type('string | null').describe('Text color (hexadecimal)'),
})
  .describe('Flare tag of the article')
  .configure({ ref: 'ArticleFlareTag' })

export type ArticleFlareTag = typeof ArticleFlareTagSchema.infer

export const SharedOrganizationSchema = type({
  'name?': 'string',
  'profile_image?': type('string.url').describe('Profile image (640x640)'),
  'profile_image_90?': type('string.url').describe('Profile image (90x90)'),
  'slug?': 'string',
  'username?': 'string',
})
  .describe('The organization the resource belongs to')
  .configure({ ref: 'SharedOrganization' })

export type SharedOrganization = typeof SharedOrganizationSchema.infer

export const SharedUserSchema = type({
  'github_username?': 'string | null',
  'name?': 'string',
  'profile_image?': type('string').describe('Profile image (640x640)'),
  'profile_image_90?': type('string').describe('Profile image (90x90)'),
  'twitter_username?': 'string | null',
  'username?': 'string',
  'website_url?': 'string.url | null',
})
  .describe('The resource creator')
  .configure({ ref: 'SharedUser' })

export type SharedUser = typeof SharedUserSchema.infer

export const ArticleIndexSchema = type({
  canonical_url: 'string.url',
  cover_image: 'string.url | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  crossposted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  description: 'string',
  edited_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'flare_tag?': ArticleFlareTagSchema,
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_comment_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'organization?': SharedOrganizationSchema,
  path: 'string',
  positive_reactions_count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  public_reactions_count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  published_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  published_timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Crossposting or published date time'),
  readable_publish_date: 'string',
  reading_time_minutes: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Reading time, in minutes'),
  slug: 'string',
  social_image: 'string.url',
  tag_list: 'string[]',
  tags: 'string',
  title: 'string',
  type_of: 'string',
  url: 'string.url',
  user: SharedUserSchema,
  comments_count: 'unknown',
})
  .describe('Representation of an article or post returned in a list')
  .configure({ ref: 'ArticleIndex' })

export type ArticleIndex = typeof ArticleIndexSchema.infer

export const CommentSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id_code?': 'string',
  'image_url?': type('string.url').describe('Podcast image url'),
  'type_of?': 'string',
})
  .describe('A Comment on an Article or Podcast Episode')
  .configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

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
})
  .describe('Representation of a followed tag')
  .configure({ ref: 'FollowedTag' })

export type FollowedTag = typeof FollowedTagSchema.infer

export const OrganizationSchema = type({
  'github_username?': 'string',
  'joined_at?': 'string',
  'location?': 'string',
  'name?': 'string',
  'story?': 'string | null',
  'summary?': 'string',
  'tag_line?': 'string | null',
  'tech_stack?': 'string',
  'twitter_username?': 'string',
  'type_of?': 'string',
  'url?': 'string',
  'username?': 'string',
})
  .describe('Representation of an Organization')
  .configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const PageSchema = type({
  'body_json?': type('string | null').describe('For JSON pages, the JSON body'),
  'body_markdown?': type('string | null').describe('The text (in markdown) of the ad (required)'),
  description: type('string').describe('For internal use, helps similar pages from one another'),
  'is_top_level_path?': type('boolean').describe(
    "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
  ),
  slug: type('string').describe('Used to link to this page in URLs, must be unique and URL-safe'),
  'social_image?': type(type({})).or('null'),
  template: type("'contained' | 'full_within_layout' | 'nav_bar_included' | 'json'").describe(
    'Controls what kind of layout the page is rendered in',
  ),
  title: type('string').describe('Title of the page'),
})
  .describe('Representation of a page object')
  .configure({ ref: 'Page' })

export type Page = typeof PageSchema.infer

export const SharedPodcastSchema = type({
  'image_url?': type('string.url').describe('Podcast image url'),
  'slug?': 'string',
  'title?': 'string',
})
  .describe('The podcast that the resource belongs to')
  .configure({ ref: 'SharedPodcast' })

export type SharedPodcast = typeof SharedPodcastSchema.infer

export const PodcastEpisodeIndexSchema = type({
  class_name: 'string',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  image_url: type('string.url').describe('Podcast episode image url or podcast image url'),
  path: 'string',
  podcast: SharedPodcastSchema,
  title: 'string',
  type_of: 'string',
})
  .describe('Representation of a podcast episode returned in a list')
  .configure({ ref: 'PodcastEpisodeIndex' })

export type PodcastEpisodeIndex = typeof PodcastEpisodeIndexSchema.infer

export const ProfileImageSchema = type({
  'image_of?': type('string').describe(
    'Determines the type of the profile image owner (user or organization)',
  ),
  'profile_image?': type('string').describe('Profile image (640x640)'),
  'profile_image_90?': type('string').describe('Profile image (90x90)'),
  'type_of?': type('string').describe('Return profile_image'),
})
  .describe('A profile image object')
  .configure({ ref: 'ProfileImage' })

export type ProfileImage = typeof ProfileImageSchema.infer

export const TagSchema = type({
  'bg_color_hex?': 'string | null',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Tag id'),
  'name?': 'string',
  'text_color_hex?': 'string | null',
})
  .describe('Representation of a tag')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const UserSchema = type({
  'github_username?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'joined_at?': 'string',
  'location?': 'string | null',
  'name?': 'string',
  'profile_image?': 'string',
  'summary?': 'string | null',
  'twitter_username?': 'string',
  'type_of?': 'string',
  'username?': 'string',
  'website_url?': 'string | null',
})
  .describe('The representation of a user')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserInviteParamSchema = type({ 'email?': 'string', 'name?': 'string | null' })
  .describe('User invite parameters')
  .configure({ ref: 'UserInviteParam' })

export type UserInviteParam = typeof UserInviteParamSchema.infer

export const VideoArticleSchema = type({
  'cloudinary_video_url?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'path?': 'string',
  'title?': 'string',
  'type_of?': 'string',
  'user?': type({ 'name?': 'string' }).describe('Author of the article'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'video_duration_in_minutes?': 'string',
  'video_source_url?': 'string',
})
  .describe('Representation of an Article with video')
  .configure({ ref: 'VideoArticle' })

export type VideoArticle = typeof VideoArticleSchema.infer

export const ListingCategoryParamParamsSchema = resolver(type('string'))
export const PageParamParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
)
export const PerPageParam10to1000ParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
    ),
)
export const PerPageParam24to1000ParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
    ),
)
export const PerPageParam30to100ParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
    ),
)
export const PerPageParam30to1000ParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
    ),
)
export const PerPageParam80to1000ParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
    ),
)

export const ApiKeySecurityScheme = {
  description:
    'API Key authentication.\n\nAuthentication for some endpoints, like write operations on the\nArticles API require a DEV API key.\n\nAll authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.\n\n### Getting an API key\n\nTo obtain one, please follow these steps:\n\n  - visit https://dev.to/settings/extensions\n  - in the "DEV API Keys" section create a new key by adding a\n    description and clicking on "Generate API Key"\n\n    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)\n\n  - You\'ll see the newly generated key in the same view\n    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
}
