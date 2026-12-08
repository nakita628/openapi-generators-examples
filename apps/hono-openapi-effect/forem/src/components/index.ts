import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})
  .annotate({
    description:
      "An image hosted by this Forem, usable in body_markdown or as an article's main_image",
  })
  .annotate({ identifier: 'ImageUrl' })

export type ImageUrl = Schema.Schema.Type<typeof ImageUrlSchema>

export const ArticleFlareTagSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  bg_color_hex: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Background color (hexadecimal)' }),
  ),
  text_color_hex: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Text color (hexadecimal)' }),
  ),
})
  .annotate({ description: 'Flare tag of the article' })
  .annotate({ identifier: 'ArticleFlareTag' })

export type ArticleFlareTag = Schema.Schema.Type<typeof ArticleFlareTagSchema>

export const SharedUserSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  twitter_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  github_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  website_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  profile_image: Schema.optionalKey(
    Schema.String.annotate({ description: 'Profile image (640x640)' }),
  ),
  profile_image_90: Schema.optionalKey(
    Schema.String.annotate({ description: 'Profile image (90x90)' }),
  ),
})
  .annotate({ description: 'The resource creator' })
  .annotate({ identifier: 'SharedUser' })

export type SharedUser = Schema.Schema.Type<typeof SharedUserSchema>

export const SharedOrganizationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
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
})
  .annotate({ description: 'The organization the resource belongs to' })
  .annotate({ identifier: 'SharedOrganization' })

export type SharedOrganization = Schema.Schema.Type<typeof SharedOrganizationSchema>

export const ArticleIndexSchema = Schema.StructWithRest(
  Schema.Struct({
    type_of: Schema.String,
    id: Schema.Number.check(Schema.isInt32()),
    title: Schema.String,
    description: Schema.String,
    cover_image: Schema.NullOr(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    readable_publish_date: Schema.String,
    social_image: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    tag_list: Schema.Array(Schema.String),
    tags: Schema.String,
    slug: Schema.String,
    path: Schema.String,
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    canonical_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    positive_reactions_count: Schema.Number.check(Schema.isInt32()),
    public_reactions_count: Schema.Number.check(Schema.isInt32()),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    edited_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    crossposted_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    published_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_comment_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    published_timestamp: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Crossposting or published date time' }),
    reading_time_minutes: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Reading time, in minutes',
    }),
    ai_disclosure_level: Schema.optionalKey(
      Schema.Literals(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']).annotate({
        description: 'Level of AI tooling usage disclosure',
      }),
    ),
    ai_disclosure_label: Schema.optionalKey(
      Schema.String.annotate({ description: 'Human-readable label of AI disclosure' }),
    ),
    user: SharedUserSchema,
    flare_tag: Schema.optionalKey(ArticleFlareTagSchema),
    organization: Schema.optionalKey(SharedOrganizationSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['comments_count'].every((key) => Object.hasOwn(input, key))))
  .annotate({ description: 'Representation of an article or post returned in a list' })
  .annotate({ identifier: 'ArticleIndex' })

export type ArticleIndex = Schema.Schema.Type<typeof ArticleIndexSchema>

export const VideoArticleSchema = Schema.Struct({
  type_of: Schema.optionalKey(Schema.String),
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
  cloudinary_video_url: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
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
  user: Schema.optionalKey(
    Schema.Struct({ name: Schema.optionalKey(Schema.String) }).annotate({
      description: 'Author of the article',
    }),
  ),
})
  .annotate({ description: 'Representation of an Article with video' })
  .annotate({ identifier: 'VideoArticle' })

export type VideoArticle = Schema.Schema.Type<typeof VideoArticleSchema>

export const ArticleSchema = Schema.Struct({
  article: Schema.Struct({
    title: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    published: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    series: Schema.optionalKey(Schema.NullOr(Schema.String)),
    main_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
    canonical_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Up to 4 tags, as an array of strings' }),
    ),
    organization_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    ai_disclosure_level: Schema.optionalKey(
      Schema.Literals(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']).annotate({
        description: 'Level of AI tooling usage disclosure',
      }),
    ),
  }),
})
  .annotate({ description: 'Representation of an Article to be created/updated' })
  .annotate({ identifier: 'Article' })

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const OrganizationSchema = Schema.Struct({
  type_of: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  twitter_username: Schema.optionalKey(Schema.String),
  github_username: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  joined_at: Schema.optionalKey(Schema.String),
  tech_stack: Schema.optionalKey(Schema.String),
  tag_line: Schema.optionalKey(Schema.NullOr(Schema.String)),
  story: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
  .annotate({ description: 'Representation of an Organization' })
  .annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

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
})
  .annotate({ description: 'Representation of a followed tag' })
  .annotate({ identifier: 'FollowedTag' })

export type FollowedTag = Schema.Schema.Type<typeof FollowedTagSchema>

export const TagSchema = Schema.Struct({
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
  bg_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
  text_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
  short_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
  .annotate({ description: 'Representation of a tag' })
  .annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const ExtendedTagSchema = Schema.Struct({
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
  pretty_name: Schema.NullOr(Schema.String),
  short_summary: Schema.NullOr(Schema.String),
  supported: Schema.Boolean,
  wiki_body_markdown: Schema.NullOr(Schema.String),
  context_note_instructions: Schema.NullOr(Schema.String),
  bg_color_hex: Schema.NullOr(Schema.String),
  text_color_hex: Schema.NullOr(Schema.String),
})
  .annotate({
    description: 'Representation of a tag with its editable fields, returned when a tag is updated',
  })
  .annotate({ identifier: 'ExtendedTag' })

export type ExtendedTag = Schema.Schema.Type<typeof ExtendedTagSchema>

export const PageSchema = Schema.Struct({
  title: Schema.String.annotate({ description: 'Title of the page' }),
  slug: Schema.String.annotate({
    description: 'Used to link to this page in URLs, must be unique and URL-safe',
  }),
  description: Schema.String.annotate({
    description: 'For internal use, helps similar pages from one another',
  }),
  body_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The text (in markdown) of the ad (required)',
    }),
  ),
  body_json: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'For JSON pages, the JSON body' }),
  ),
  body_html: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
    }),
  ),
  is_top_level_path: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
    }),
  ),
  social_image: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  organization_id: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'The ID of the organization the page belongs to, if any' }),
  ),
  event_id: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'The ID of the event the page belongs to, if any' }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Display order position for organization pages',
    }),
  ),
  show_in_navigation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
  }),
  template: Schema.Literals([
    'contained',
    'full_within_layout',
    'nav_bar_included',
    'json',
    'css',
    'txt',
    'embed_html',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
    .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
})
  .annotate({ description: 'Representation of a page object' })
  .annotate({ identifier: 'Page' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const SharedPodcastSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Podcast image url',
    }),
  ),
})
  .annotate({ description: 'The podcast that the resource belongs to' })
  .annotate({ identifier: 'SharedPodcast' })

export type SharedPodcast = Schema.Schema.Type<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = Schema.Struct({
  type_of: Schema.String,
  id: Schema.Number.check(Schema.isInt32()),
  class_name: Schema.String,
  path: Schema.String,
  title: Schema.String,
  image_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Podcast episode image url or podcast image url',
  }),
  podcast: SharedPodcastSchema,
})
  .annotate({ description: 'Representation of a podcast episode returned in a list' })
  .annotate({ identifier: 'PodcastEpisodeIndex' })

export type PodcastEpisodeIndex = Schema.Schema.Type<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = Schema.Struct({
  type_of: Schema.optionalKey(Schema.String.annotate({ description: 'Return profile_image' })),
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
})
  .annotate({ description: 'A profile image object' })
  .annotate({ identifier: 'ProfileImage' })

export type ProfileImage = Schema.Schema.Type<typeof ProfileImageSchema>

export const UserSchema = Schema.Struct({
  type_of: Schema.optionalKey(Schema.String),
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
  username: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  twitter_username: Schema.optionalKey(Schema.String),
  github_username: Schema.optionalKey(Schema.String),
  website_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  location: Schema.optionalKey(Schema.NullOr(Schema.String)),
  joined_at: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'The representation of a user returned in a list' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ExtendedUserSchema = Schema.Struct({
  type_of: Schema.optionalKey(Schema.String),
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
  username: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  twitter_username: Schema.optionalKey(Schema.String),
  github_username: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Email (requires authentication and if user allows displaying email on their profile) or nil',
    }),
  ),
  website_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  location: Schema.optionalKey(Schema.NullOr(Schema.String)),
  joined_at: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(Schema.String),
  badge_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'ids of the badges awarded to the user',
    }),
  ),
})
  .annotate({ description: 'The representation of a user' })
  .annotate({ identifier: 'ExtendedUser' })

export type ExtendedUser = Schema.Schema.Type<typeof ExtendedUserSchema>

export const MyUserSchema = Schema.Struct({
  type_of: Schema.optionalKey(Schema.String),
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
  username: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  twitter_username: Schema.optionalKey(Schema.String),
  github_username: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Authenticated user's own email address, always returned regardless of display_email_on_profile setting",
    }),
  ),
  website_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  location: Schema.optionalKey(Schema.NullOr(Schema.String)),
  joined_at: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(Schema.String),
  badge_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'ids of the badges awarded to the user',
    }),
  ),
  followers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'The representation of a user when accessed by themselves' })
  .annotate({ identifier: 'MyUser' })

export type MyUser = Schema.Schema.Type<typeof MyUserSchema>

export const CommentSchema = Schema.Struct({
  type_of: Schema.optionalKey(Schema.String),
  id_code: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Podcast image url',
    }),
  ),
  ai_disclosure_level: Schema.optionalKey(
    Schema.Literals(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']).annotate({
      description: 'Level of AI tooling usage disclosure',
    }),
  ),
  ai_disclosure_label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable label of AI disclosure' }),
  ),
})
  .annotate({ description: 'A Comment on an Article or Podcast Episode' })
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const UserInviteParamSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
  .annotate({ description: 'User invite parameters' })
  .annotate({ identifier: 'UserInviteParam' })

export type UserInviteParam = Schema.Schema.Type<typeof UserInviteParamSchema>

export const BillboardSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the Billboard' }),
  ),
  name: Schema.String.annotate({
    description: 'For internal use, helps distinguish ads from one another',
  }),
  body_markdown: Schema.String.annotate({
    description: 'The text (in markdown) of the ad (required)',
  }),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Ad must be both published and approved to be in rotation',
    }),
  ),
  published: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Ad must be both published and approved to be in rotation',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Timestamp when the billboard expires. After this time, the billboard will automatically be marked as not approved.',
    }),
  ),
  organization_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Identifies the organization to which the ad belongs',
    }),
  ),
  creator_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Identifies the user who created the ad.',
    }),
  ),
  placement_area: Schema.Literals([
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
  ]).annotate({ description: 'Identifies which area of site layout the ad can appear in' }),
  tag_list: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Tags on which this ad can be displayed (blank is all/any tags)',
    }),
  ),
  exclude_article_ids: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Articles this ad should *not* appear on (blank means no articles are disallowed, and this ad can appear next to any/all articles). Comma-separated list of integer Article IDs',
    }),
  ),
  audience_segment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Specifies a specific audience segment who will see this billboard',
    }),
  ),
  audience_segment_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Specifies a group of users who will see this billboard (must match audience_segment_id if both provided)',
    }),
  ),
  target_geolocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Locations to show this billboard in (blank means it will be shown in all locations). Specified as a comma-separated list or array of ISO 3166-2 country and optionally region codes)',
    }),
  ),
  display_to: Schema.Literals(['all', 'logged_in', 'logged_out'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
    .annotate({ description: 'Potentially limits visitors to whom the ad is visible' }),
  render_mode: Schema.Literals(['forem_markdown', 'raw'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('forem_markdown')))
    .annotate({
      description: 'Controls whether body_markdown is rendered as Forem Markdown or raw HTML',
    }),
  isolate_content: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When true for raw billboards, wraps content in an open Shadow DOM and scoped JS sandbox',
  }),
  type_of: Schema.Literals(['in_house', 'community', 'external'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('in_house')))
    .annotate({
      description:
        "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
    }),
})
  .annotate({ description: 'Billboard, aka Widget, ex. Display Ad' })
  .annotate({ identifier: 'Billboard' })

export type Billboard = Schema.Schema.Type<typeof BillboardSchema>

export const BillboardCampaignSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the BillboardCampaign',
    }),
  ),
  name: Schema.String.annotate({ description: 'The campaign name (required)' }),
  organization_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Optional organization that owns the campaign',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Timestamp when the campaign expires and its billboards are taken down',
    }),
  ),
  max_impressions_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Total impression cap across the campaign's billboards (0 means no cap)",
    }),
  ),
  max_clicks_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Total click cap across the campaign's billboards (0 means no cap)",
    }),
  ),
  ideal_daily_impressions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Target daily impressions for automated 10-minute titration (0 disables pacing)',
    }),
  ),
  delivery_throttle_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})
  .annotate({
    description:
      'Groups billboards that share delivery caps, an end date, and ideal daily impression pacing',
  })
  .annotate({ identifier: 'BillboardCampaign' })

export type BillboardCampaign = Schema.Schema.Type<typeof BillboardCampaignSchema>

export const SegmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the segment' }),
  ),
  type_of: Schema.Literal('manual')
    .pipe(Schema.withDecodingDefault(Effect.succeed('manual')))
    .annotate({ description: 'Marks the segment as manually managed (other types are internal)' }),
  user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current number of users in the segment',
    }),
  ),
})
  .annotate({ description: 'A manually managed audience segment' })
  .annotate({ identifier: 'Segment' })

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const SegmentUserIdsSchema = Schema.Struct({
  user_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isMaxLength(10000)),
  ),
}).annotate({ identifier: 'SegmentUserIds' })

export type SegmentUserIds = Schema.Schema.Type<typeof SegmentUserIdsSchema>

export const AgentSessionIndexSchema = Schema.Struct({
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
    ),
  slug: Schema.String,
  title: Schema.String,
  tool_name: Schema.String.annotate({
    description: 'Tool that produced the session (e.g. claude_code, codex)',
  }),
  total_messages: Schema.Number.check(Schema.isInt32()),
  published: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})
  .annotate({
    description: 'Representation of an agent session returned in a list or after creation',
  })
  .annotate({ identifier: 'AgentSessionIndex' })

export type AgentSessionIndex = Schema.Schema.Type<typeof AgentSessionIndexSchema>

export const AgentSessionShowSchema = Schema.Struct({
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
    ),
  slug: Schema.String,
  title: Schema.String,
  tool_name: Schema.String.annotate({
    description: 'Tool that produced the session (e.g. claude_code, codex)',
  }),
  total_messages: Schema.Number.check(Schema.isInt32()),
  curated_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of curated messages selected for display',
  }),
  published: Schema.Boolean,
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'Session metadata (tool-specific)' }),
  ),
  messages: Schema.Array(Schema.Struct({})).annotate({
    description: 'All normalized messages in the session',
  }),
  slices: Schema.Array(Schema.Struct({})).annotate({
    description: 'Named slices grouping message ranges',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})
  .annotate({
    description: 'Full representation of an agent session including messages and curation data',
  })
  .annotate({ identifier: 'AgentSessionShow' })

export type AgentSessionShow = Schema.Schema.Type<typeof AgentSessionShowSchema>

export const PollOptionSchema = Schema.Struct({
  type_of: Schema.Literal('poll_option').annotate({ description: 'Resource discriminator' }),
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
    ),
  markdown: Schema.NullOr(Schema.String).annotate({ description: 'Option text in markdown' }),
  processed_html: Schema.NullOr(Schema.String).annotate({
    description: 'Option text rendered as HTML',
  }),
  position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Display order within the poll',
  }),
  poll_votes_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of votes for this option',
  }),
  supplementary_text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional descriptive text for the option',
    }),
  ),
})
  .annotate({ description: 'A single option within a poll' })
  .annotate({ identifier: 'PollOption' })

export type PollOption = Schema.Schema.Type<typeof PollOptionSchema>

export const PollSchema = Schema.Struct({
  type_of: Schema.Literal('poll').annotate({ description: 'Resource discriminator' }),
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
    ),
  prompt_markdown: Schema.NullOr(Schema.String).annotate({
    description: 'Question text in markdown',
  }),
  prompt_html: Schema.NullOr(Schema.String).annotate({
    description: 'Question text rendered as HTML',
  }),
  poll_type_of: Schema.Literals([
    'single_choice',
    'multiple_choice',
    'scale',
    'text_input',
  ]).annotate({
    description: 'Poll question type: single_choice, multiple_choice, scale, or text_input',
  }),
  position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Display order within the survey',
  }),
  poll_votes_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of votes across all options',
  }),
  poll_skips_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of users who skipped this poll',
  }),
  poll_options_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of options in this poll',
  }),
  scale_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Minimum value for scale polls',
    }),
  ),
  scale_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Maximum value for scale polls',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  poll_options: Schema.Array(PollOptionSchema).annotate({
    description: 'The available options for this poll',
  }),
})
  .annotate({ description: 'A poll (question) belonging to a survey or article' })
  .annotate({ identifier: 'Poll' })

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const SurveySchema = Schema.Struct({
  type_of: Schema.Literal('survey').annotate({ description: 'Resource discriminator' }),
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
    ),
  title: Schema.String,
  slug: Schema.String,
  survey_type_of: Schema.Literals(['community_pulse', 'industry', 'fun', 'beta_testing']).annotate({
    description: 'Survey category',
  }),
  active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the survey is currently active',
    }),
  ),
  display_title: Schema.Boolean.annotate({
    description: 'Whether to show the title to respondents',
  }),
  allow_resubmission: Schema.Boolean.annotate({
    description: 'Whether users can submit multiple times',
  }),
  daily_email_distributions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Daily email distributions count',
    }),
  ),
  extra_email_context_paragraph: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional context paragraph for emails' }),
  ),
  target_response_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Target response count' }),
  ),
  target_completion_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Target completion date in the future' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a survey' })
  .annotate({ identifier: 'Survey' })

export type Survey = Schema.Schema.Type<typeof SurveySchema>

export const SurveyWithPollsSchema = (() => {
  const M0 = SurveySchema
  const M1 = Schema.Struct({
    polls: Schema.Array(PollSchema).annotate({
      description: 'All polls in the survey, ordered by position',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Representation of a survey including its polls and poll options' })
  .annotate({ identifier: 'SurveyWithPolls' })

export type SurveyWithPolls = Schema.Schema.Type<typeof SurveyWithPollsSchema>

export const SurveyInputSchema = Schema.Struct({
  survey: Schema.Struct({
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the survey' })),
    survey_type_of: Schema.optionalKey(
      Schema.Literals(['community_pulse', 'industry', 'fun', 'beta_testing']).annotate({
        description: 'Survey category',
      }),
    ),
    type_of: Schema.optionalKey(
      Schema.Literals(['community_pulse', 'industry', 'fun', 'beta_testing']).annotate({
        description: 'Survey category (alias of survey_type_of)',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the survey is active' }),
    ),
    display_title: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to show the title to respondents' }),
    ),
    allow_resubmission: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether users can submit multiple times' }),
    ),
    daily_email_distributions: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Daily email distributions count',
      }),
    ),
    extra_email_context_paragraph: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional context paragraph for emails',
      }),
    ),
    target_response_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Target response count' }),
    ),
    target_completion_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Target completion date in the future' }),
    ),
    polls: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'ID of the poll to update, omit for new polls' }),
          ),
          prompt_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'Question text in markdown' }),
          ),
          poll_type_of: Schema.optionalKey(
            Schema.Literals(['single_choice', 'multiple_choice', 'scale', 'text_input']).annotate({
              description: 'Poll type',
            }),
          ),
          type_of: Schema.optionalKey(
            Schema.Literals(['single_choice', 'multiple_choice', 'scale', 'text_input']).annotate({
              description: 'Poll type (alias of poll_type_of)',
            }),
          ),
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Display order within survey',
            }),
          ),
          scale_min: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Minimum value for scale polls',
            }),
          ),
          scale_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Maximum value for scale polls',
            }),
          ),
          _destroy: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set to true to destroy this poll' }),
          ),
          poll_options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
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
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: 'ID of the option to update, omit for new options' }),
                ),
                markdown: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Option markdown text' }),
                ),
                supplementary_text: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Optional supplementary text' }),
                ),
                position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'Display order within poll',
                  }),
                ),
                _destroy: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Set to true to destroy this option' }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
})
  .annotate({ description: 'Parameters for creating or updating a survey' })
  .annotate({ identifier: 'SurveyInput' })

export type SurveyInput = Schema.Schema.Type<typeof SurveyInputSchema>

export const PollVoteSchema = Schema.Struct({
  type_of: Schema.Literal('poll_vote').annotate({ description: 'Resource discriminator' }),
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
    ),
  poll_id: Schema.Union([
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
  poll_option_id: Schema.Union([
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
  user_id: Schema.Union([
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
  user_email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  session_start: Schema.Number.check(Schema.isInt32()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a single poll vote cast by a user' })
  .annotate({ identifier: 'PollVote' })

export type PollVote = Schema.Schema.Type<typeof PollVoteSchema>

export const PollTextResponseSchema = Schema.Struct({
  type_of: Schema.Literal('poll_text_response').annotate({ description: 'Resource discriminator' }),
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
    ),
  poll_id: Schema.Union([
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
  user_id: Schema.Union([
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
  user_email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  text_content: Schema.String,
  session_start: Schema.Number.check(Schema.isInt32()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a free-text response to a text-input poll' })
  .annotate({ identifier: 'PollTextResponse' })

export type PollTextResponse = Schema.Schema.Type<typeof PollTextResponseSchema>

export const TrendSchema = Schema.Struct({
  type_of: Schema.String,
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
    ),
  name: Schema.String,
  slug: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  key_questions: Schema.Array(Schema.String),
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  articles_count: Schema.Number.check(Schema.isInt32()),
  cover_image: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  first_observed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_observed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a trend' })
  .annotate({ identifier: 'Trend' })

export type Trend = Schema.Schema.Type<typeof TrendSchema>

export const ConceptDailyMetricSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  articles_count: Schema.Number.check(Schema.isInt()),
  comments_count: Schema.Number.check(Schema.isInt()),
  page_views: Schema.Number.check(Schema.isInt()),
  reactions_count: Schema.Number.check(Schema.isInt()),
  popularity_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})
  .annotate({ description: 'Representation of daily metrics for a concept' })
  .annotate({ identifier: 'ConceptDailyMetric' })

export type ConceptDailyMetric = Schema.Schema.Type<typeof ConceptDailyMetricSchema>

export const ConceptSchema = Schema.Struct({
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
    ),
  name: Schema.String,
  slug: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  parent_id: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  similarity_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  daily_metrics: Schema.optionalKey(Schema.Array(ConceptDailyMetricSchema)),
  top_articles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
        title: Schema.optionalKey(Schema.String),
        slug: Schema.optionalKey(Schema.String),
        score: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        published_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  ),
})
  .annotate({ description: 'Representation of a concept' })
  .annotate({ identifier: 'Concept' })

export type Concept = Schema.Schema.Type<typeof ConceptSchema>

export const RequestRedirectSchema = Schema.Struct({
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
    ),
  original_url: Schema.String,
  destination_url: Schema.String,
  request_domain: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a request redirect' })
  .annotate({ identifier: 'RequestRedirect' })

export type RequestRedirect = Schema.Schema.Type<typeof RequestRedirectSchema>

export const BadgeSchema = Schema.Struct({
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
    ),
  title: Schema.String,
  slug: Schema.String,
  description: Schema.String,
  badge_image: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
  ),
  credits_awarded: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  allow_multiple_awards: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a badge' })
  .annotate({ identifier: 'Badge' })

export type Badge = Schema.Schema.Type<typeof BadgeSchema>

export const BadgeAchievementSchema = Schema.Struct({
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
    ),
  user_id: Schema.Union([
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
  badge_id: Schema.Union([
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
  rewarding_context_message_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
  include_default_description: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Key/value data supplied for context',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a badge achievement' })
  .annotate({ identifier: 'BadgeAchievement' })

export type BadgeAchievement = Schema.Schema.Type<typeof BadgeAchievementSchema>

export const RecommendedArticlesListSchema = Schema.Struct({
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
    ),
  name: Schema.String,
  placement_area: Schema.String,
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  user_id: Schema.Union([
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
  article_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of a recommended articles list' })
  .annotate({ identifier: 'RecommendedArticlesList' })

export type RecommendedArticlesList = Schema.Schema.Type<typeof RecommendedArticlesListSchema>

export const SubforemSchema = Schema.Struct({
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
    ),
  domain: Schema.String,
  root: Schema.Boolean,
  name: Schema.String,
  description: Schema.String,
  logo_image_url: Schema.String,
  cover_image_url: Schema.String,
})
  .annotate({ description: 'Representation of a subforem' })
  .annotate({ identifier: 'Subforem' })

export type Subforem = Schema.Schema.Type<typeof SubforemSchema>

export const EventSummarySchema = Schema.Struct({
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
    ),
  membership_id: Schema.optionalKey(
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
  title: Schema.String,
  event_name_slug: Schema.String,
  event_variation_slug: Schema.String,
  path: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  type_of: Schema.Literals([
    'live_stream',
    'takeover',
    'other',
    'challenge',
    'meetup',
    'conference',
  ]),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  published: Schema.Boolean,
  primary_stream_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  bg_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
  cover_image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  banner_image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: Schema.Literals(['live', 'upcoming', 'ended']),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  role: Schema.optionalKey(Schema.NullOr(Schema.String)),
  featured: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'Compact event summary with hierarchy membership metadata' })
  .annotate({ identifier: 'EventSummary' })

export type EventSummary = Schema.Schema.Type<typeof EventSummarySchema>

export const EventScheduleSummarySchema = Schema.Struct({
  hero_state: Schema.Literals(['live', 'upcoming', 'past', 'empty']),
  hero_sub_event: Schema.optionalKey(Schema.NullOr(EventSummarySchema)),
  live_count: Schema.Number.check(Schema.isInt()),
  upcoming_count: Schema.Number.check(Schema.isInt()),
  past_count: Schema.Number.check(Schema.isInt()),
  total_count: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Live and upcoming sub-event schedule summary for a parent event' })
  .annotate({ identifier: 'EventScheduleSummary' })

export type EventScheduleSummary = Schema.Schema.Type<typeof EventScheduleSummarySchema>

export const EventMembershipSchema = Schema.Struct({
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
    ),
  parent_event_id: Schema.Union([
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
  child_event_id: Schema.Union([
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
  position: Schema.Number.check(Schema.isInt()),
  role: Schema.optionalKey(Schema.NullOr(Schema.String)),
  featured: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  child_event: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
        title: Schema.optionalKey(Schema.String),
        event_name_slug: Schema.optionalKey(Schema.String),
        event_variation_slug: Schema.optionalKey(Schema.String),
        path: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        type_of: Schema.optionalKey(
          Schema.Literals([
            'live_stream',
            'takeover',
            'other',
            'challenge',
            'meetup',
            'conference',
          ]),
        ),
        start_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        published: Schema.optionalKey(Schema.Boolean),
        primary_stream_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        bg_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
        cover_image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        banner_image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        status: Schema.optionalKey(Schema.Literals(['live', 'upcoming', 'ended'])),
      }),
    ),
  ),
})
  .annotate({ description: 'Many-to-many parent/child relationship between two events' })
  .annotate({ identifier: 'EventMembership' })

export type EventMembership = Schema.Schema.Type<typeof EventMembershipSchema>

export const EventMembershipInputSchema = Schema.Struct({
  event_membership: Schema.Struct({
    child_event_id: Schema.optionalKey(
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
    position: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
      }),
    ),
    role: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      ),
    ),
    featured: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
})
  .annotate({ description: 'Parameters to attach or update a sub-event membership' })
  .annotate({ identifier: 'EventMembershipInput' })

export type EventMembershipInput = Schema.Schema.Type<typeof EventMembershipInputSchema>

export const EventMembershipsResponseSchema = Schema.Struct({
  event_id: Schema.Union([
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
  hero_state: Schema.Literals(['live', 'upcoming', 'past', 'empty']),
  hero_sub_event: Schema.optionalKey(Schema.NullOr(EventSummarySchema)),
  live_sub_events: Schema.Array(EventSummarySchema),
  upcoming_sub_events: Schema.Array(EventSummarySchema),
  past_sub_events: Schema.Array(EventSummarySchema),
  sub_events: Schema.Array(EventSummarySchema),
  parent_events: Schema.Array(EventSummarySchema),
})
  .annotate({ description: 'Full hierarchy and categorized sub-event schedule for an event' })
  .annotate({ identifier: 'EventMembershipsResponse' })

export type EventMembershipsResponse = Schema.Schema.Type<typeof EventMembershipsResponseSchema>

export const EventSchema = Schema.Struct({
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
    ),
  title: Schema.String,
  event_name_slug: Schema.String,
  event_variation_slug: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  full_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Full text dump of all event details, intended for agent and API consumption.',
    }),
  ),
  type_of: Schema.Literals([
    'live_stream',
    'takeover',
    'other',
    'challenge',
    'meetup',
    'conference',
  ]),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  published: Schema.Boolean,
  elevated: Schema.optionalKey(Schema.Boolean),
  priority_elevation: Schema.optionalKey(Schema.Boolean),
  allow_articles: Schema.optionalKey(Schema.Boolean),
  primary_stream_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  bg_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
  banner_image_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Wide page banner image URL (1600x320, 5:1).',
    }),
  ),
  social_image_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Social sharing (og:image) and event card image URL (1200x630, 1.91:1).',
    }),
  ),
  broadcast_config: Schema.optionalKey(
    Schema.Literals(['no_broadcast', 'tagged_broadcast', 'global_broadcast']),
  ),
  broadcast_ended_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  organization_id: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  page_id: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  tags_array: Schema.optionalKey(Schema.Array(Schema.String)),
  cached_tag_list: Schema.optionalKey(Schema.NullOr(Schema.String)),
  parent_event_ids: Schema.optionalKey(
    Schema.Array(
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
  ),
  sub_event_ids: Schema.optionalKey(
    Schema.Array(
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
  ),
  parent_events: Schema.optionalKey(Schema.Array(EventSummarySchema)),
  sub_events: Schema.optionalKey(Schema.Array(EventSummarySchema)),
  schedule: Schema.optionalKey(EventScheduleSummarySchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'Representation of an event' })
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventInputSchema = Schema.Struct({
  event: Schema.Struct({
    title: Schema.String,
    event_name_slug: Schema.String,
    event_variation_slug: Schema.String,
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    body_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
    full_details: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Full text dump of all event details.',
      }),
    ),
    primary_stream_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    published: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    elevated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    priority_elevation: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
    }),
    allow_articles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    bg_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
    start_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type_of: Schema.optionalKey(
      Schema.Literals(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
    ),
    organization_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    cover_image: Schema.optionalKey(
      Schema.NullOr(Schema.instanceOf(File)).annotate({
        description:
          'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
      }),
    ),
    banner_image: Schema.optionalKey(
      Schema.NullOr(Schema.instanceOf(File)).annotate({
        description: 'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
      }),
    ),
    tag_list: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parent_event_ids: Schema.optionalKey(
      Schema.Array(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    sub_event_ids: Schema.optionalKey(
      Schema.Array(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    sub_event_memberships: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          child_event_id: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          role: Schema.optionalKey(Schema.NullOr(Schema.String)),
          featured: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  }),
})
  .annotate({ description: 'Representation of an Event to be created/updated' })
  .annotate({ identifier: 'EventInput' })

export type EventInput = Schema.Schema.Type<typeof EventInputSchema>

export const PageParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
  ),
)
export const PerPageParam10to1000ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
  ),
)
export const PerPageParam24to1000ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
  ),
)
export const PerPageParam30to1000ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
  ),
)
export const PerPageParam30to100ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
  ),
)
export const PerPageParam80to1000ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
  ),
)
export const ListingCategoryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
