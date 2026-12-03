import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArticleSchema = Schema.Struct({
  article: Schema.Struct({
    body_markdown: Schema.optionalKey(Schema.String),
    canonical_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.String),
    main_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
    organization_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    published: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    series: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
  }),
}).annotate({ description: 'Representation of an Article to be created/updated' })

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const ArticleFlareTagSchema = Schema.Struct({
  bg_color_hex: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Background color (hexadecimal)' }),
  ),
  name: Schema.optionalKey(Schema.String),
  text_color_hex: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Text color (hexadecimal)' }),
  ),
}).annotate({ description: 'Flare tag of the article' })

export type ArticleFlareTag = Schema.Schema.Type<typeof ArticleFlareTagSchema>

export const SharedOrganizationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Profile image (640x640)',
    }),
  ),
  profile_image_90: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Profile image (90x90)',
    }),
  ),
  slug: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The organization the resource belongs to' })

export type SharedOrganization = Schema.Schema.Type<typeof SharedOrganizationSchema>

export const SharedUserSchema = Schema.Struct({
  github_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(
    Schema.String.annotate({ description: 'Profile image (640x640)' }),
  ),
  profile_image_90: Schema.optionalKey(
    Schema.String.annotate({ description: 'Profile image (90x90)' }),
  ),
  twitter_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  username: Schema.optionalKey(Schema.String),
  website_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
}).annotate({ description: 'The resource creator' })

export type SharedUser = Schema.Schema.Type<typeof SharedUserSchema>

export const ArticleIndexSchema = Schema.StructWithRest(
  Schema.Struct({
    canonical_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    cover_image: Schema.NullOr(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    crossposted_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.String,
    edited_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    flare_tag: Schema.optionalKey(ArticleFlareTagSchema),
    id: Schema.Number.check(Schema.isInt32()),
    last_comment_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    organization: Schema.optionalKey(SharedOrganizationSchema),
    path: Schema.String,
    positive_reactions_count: Schema.Number.check(Schema.isInt32()),
    public_reactions_count: Schema.Number.check(Schema.isInt32()),
    published_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    published_timestamp: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Crossposting or published date time' }),
    readable_publish_date: Schema.String,
    reading_time_minutes: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Reading time, in minutes',
    }),
    slug: Schema.String,
    social_image: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    tag_list: Schema.Array(Schema.String),
    tags: Schema.String,
    title: Schema.String,
    type_of: Schema.String,
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    user: SharedUserSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['comments_count'].every((key) => key in input)))
  .annotate({ description: 'Representation of an article or post returned in a list' })

export type ArticleIndex = Schema.Schema.Type<typeof ArticleIndexSchema>

export const CommentSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id_code: Schema.optionalKey(Schema.String),
  image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Podcast image url',
    }),
  ),
  type_of: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A Comment on an Article or Podcast Episode' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const FollowedTagSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Tag id' }),
  name: Schema.String,
  points: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
}).annotate({ description: 'Representation of a followed tag' })

export type FollowedTag = Schema.Schema.Type<typeof FollowedTagSchema>

export const OrganizationSchema = Schema.Struct({
  github_username: Schema.optionalKey(Schema.String),
  joined_at: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  story: Schema.optionalKey(Schema.NullOr(Schema.String)),
  summary: Schema.optionalKey(Schema.String),
  tag_line: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tech_stack: Schema.optionalKey(Schema.String),
  twitter_username: Schema.optionalKey(Schema.String),
  type_of: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Representation of an Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const PageSchema = Schema.Struct({
  body_json: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'For JSON pages, the JSON body' }),
  ),
  body_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The text (in markdown) of the ad (required)',
    }),
  ),
  description: Schema.String.annotate({
    description: 'For internal use, helps similar pages from one another',
  }),
  is_top_level_path: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
    }),
  ),
  slug: Schema.String.annotate({
    description: 'Used to link to this page in URLs, must be unique and URL-safe',
  }),
  social_image: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  template: Schema.Literals(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
    .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
  title: Schema.String.annotate({ description: 'Title of the page' }),
}).annotate({ description: 'Representation of a page object' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const SharedPodcastSchema = Schema.Struct({
  image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Podcast image url',
    }),
  ),
  slug: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The podcast that the resource belongs to' })

export type SharedPodcast = Schema.Schema.Type<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = Schema.Struct({
  class_name: Schema.String,
  id: Schema.Number.check(Schema.isInt32()),
  image_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Podcast episode image url or podcast image url',
  }),
  path: Schema.String,
  podcast: SharedPodcastSchema,
  title: Schema.String,
  type_of: Schema.String,
}).annotate({ description: 'Representation of a podcast episode returned in a list' })

export type PodcastEpisodeIndex = Schema.Schema.Type<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = Schema.Struct({
  image_of: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Determines the type of the profile image owner (user or organization)',
    }),
  ),
  profile_image: Schema.optionalKey(
    Schema.String.annotate({ description: 'Profile image (640x640)' }),
  ),
  profile_image_90: Schema.optionalKey(
    Schema.String.annotate({ description: 'Profile image (90x90)' }),
  ),
  type_of: Schema.optionalKey(Schema.String.annotate({ description: 'Return profile_image' })),
}).annotate({ description: 'A profile image object' })

export type ProfileImage = Schema.Schema.Type<typeof ProfileImageSchema>

export const TagSchema = Schema.Struct({
  bg_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Tag id' }),
  ),
  name: Schema.optionalKey(Schema.String),
  text_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'Representation of a tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const UserSchema = Schema.Struct({
  github_username: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  joined_at: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  twitter_username: Schema.optionalKey(Schema.String),
  type_of: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  website_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'The representation of a user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserInviteParamSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'User invite parameters' })

export type UserInviteParam = Schema.Schema.Type<typeof UserInviteParamSchema>

export const VideoArticleSchema = Schema.Struct({
  cloudinary_video_url: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  path: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  type_of: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(
    Schema.Struct({ name: Schema.optionalKey(Schema.String) }).annotate({
      description: 'Author of the article',
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  video_duration_in_minutes: Schema.optionalKey(Schema.String),
  video_source_url: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Representation of an Article with video' })

export type VideoArticle = Schema.Schema.Type<typeof VideoArticleSchema>

export const ListingCategoryParamParamsSchema = Schema.String
export const PageParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const PerPageParam10to1000ParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const PerPageParam24to1000ParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(24)))
export const PerPageParam30to100ParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
export const PerPageParam30to1000ParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
export const PerPageParam80to1000ParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(80)))

export const ApiKeySecurityScheme = {
  description:
    'API Key authentication.\n\nAuthentication for some endpoints, like write operations on the\nArticles API require a DEV API key.\n\nAll authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.\n\n### Getting an API key\n\nTo obtain one, please follow these steps:\n\n  - visit https://dev.to/settings/extensions\n  - in the "DEV API Keys" section create a new key by adding a\n    description and clicking on "Generate API Key"\n\n    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)\n\n  - You\'ll see the newly generated key in the same view\n    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
}

export const postApiAdminUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserInviteParamSchema),
})

export const getApiArticlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      tag: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      tags_exclude: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.Literals(['fresh', 'rising', 'all'])),
      top: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      collection_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const postApiArticlesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ArticleSchema),
})

export const getApiArticlesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const getApiArticlesMeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const getApiArticlesMeAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const getApiArticlesMePublishedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const getApiArticlesMeUnpublishedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const getApiArticlesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putApiArticlesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArticleSchema),
})

export const putApiArticlesIdUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ note: Schema.optionalKey(Schema.String) })),
})

export const getApiArticlesUsernameSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      a_id: Schema.optionalKey(Schema.String),
      p_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const getApiCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getApiDisplayAdsHandler = defineHandler({})

export const postApiDisplayAdsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      approved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Ad must be both published and approved to be in rotation',
        }),
      ),
      body_markdown: Schema.String.annotate({
        description: 'The text (in markdown) of the ad (required)',
      }),
      creator_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Identifies the user who created the ad.',
        }),
      ),
      display_to: Schema.Literals(['all', 'logged_in', 'logged_out'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
        .annotate({ description: 'Potentially limits visitors to whom the ad is visible' }),
      name: Schema.String.annotate({
        description: 'For internal use, helps distinguish ads from one another',
      }),
      organization_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Identifies the organization to which the ad belongs',
        }),
      ),
      placement_area: Schema.Literals([
        'sidebar_left',
        'sidebar_left_2',
        'sidebar_right',
        'post_sidebar',
        'post_comments',
      ]).annotate({ description: 'Identifies which area of site layout the ad can appear in' }),
      published: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Ad must be both published and approved to be in rotation',
        }),
      ),
      tag_list: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Tags on which this ad can be displayed (blank is all/any tags)',
        }),
      ),
      type_of: Schema.Literals(['in_house', 'community', 'external'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('in_house')))
        .annotate({
          description:
            "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
        }),
    }),
  ),
})

export const getApiDisplayAdsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
})

export const putApiDisplayAdsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      approved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Ad must be both published and approved to be in rotation',
        }),
      ),
      body_markdown: Schema.String.annotate({
        description: 'The text (in markdown) of the ad (required)',
      }),
      creator_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Identifies the user who created the ad.',
        }),
      ),
      display_to: Schema.Literals(['all', 'logged_in', 'logged_out'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
        .annotate({ description: 'Potentially limits visitors to whom the ad is visible' }),
      name: Schema.String.annotate({
        description: 'For internal use, helps distinguish ads from one another',
      }),
      organization_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Identifies the organization to which the ad belongs, required for 'community' type ads",
        }),
      ),
      placement_area: Schema.Literals([
        'sidebar_left',
        'sidebar_left_2',
        'sidebar_right',
        'post_sidebar',
        'post_comments',
      ]).annotate({ description: 'Identifies which area of site layout the ad can appear in' }),
      published: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Ad must be both published and approved to be in rotation',
        }),
      ),
      tag_list: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Tags on which this ad can be displayed (blank is all/any tags)',
        }),
      ),
    }),
  ),
})

export const putApiDisplayAdsIdUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
})

export const getApiFollowersUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        name: Schema.optionalKey(Schema.String.annotate({ description: "The follower's name" })),
        path: Schema.optionalKey(
          Schema.String.annotate({ description: "A path to the follower's profile" }),
        ),
        profile_image: Schema.optionalKey(
          Schema.String.annotate({ description: 'Profile image (640x640)' }),
        ),
        type_of: Schema.optionalKey(
          Schema.String.annotate({ description: 'user_follower by default' }),
        ),
        user_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({ description: "The follower's user id" }),
        ),
      }).annotate({ description: 'A follower' }),
    ),
  ),
})

export const getApiFollowsTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FollowedTagSchema)),
})

export const getApiOrganizationsUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiOrganizationsUsernameArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const getApiOrganizationsUsernameUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getApiPagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PageSchema)),
})

export const postApiPagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body_json: Schema.optionalKey(
        Schema.String.annotate({ description: 'For JSON pages, the JSON body' }),
      ),
      body_markdown: Schema.optionalKey(
        Schema.String.annotate({ description: 'The text (in markdown) of the ad (required)' }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'For internal use, helps similar pages from one another',
        }),
      ),
      is_top_level_path: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        }),
      ),
      slug: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Used to link to this page in URLs, must be unique and URL-safe',
        }),
      ),
      template: Schema.Literals(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
        .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the page' })),
    }),
  ),
})

export const getApiPagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSchema),
})

export const putApiPagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  json: Schema.toStandardSchemaV1(PageSchema),
  response: Schema.toStandardSchemaV1(PageSchema),
})

export const deleteApiPagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSchema),
})

export const getApiPodcastEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PodcastEpisodeIndexSchema)),
})

export const getApiProfileImagesUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiReactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
    }),
  ),
})

export const postApiReactionsToggleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
    }),
  ),
})

export const getApiReadinglistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)),
})

export const getApiTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const getApiUsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putApiUsersIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
})

export const putApiUsersIdUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
})

export const getApiVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoArticleSchema)),
})
