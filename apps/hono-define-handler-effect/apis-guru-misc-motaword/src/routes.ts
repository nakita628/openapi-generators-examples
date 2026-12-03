import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountGlossaryUploadRequestSchema = Schema.Struct({
  glossary: Schema.instanceOf(File).annotate({
    description: 'Glossary file. Currently supported formats: .xlsx, .tbx',
  }),
})

export type AccountGlossaryUploadRequest = Schema.Schema.Type<
  typeof AccountGlossaryUploadRequestSchema
>

export const AccountStyleGuideUploadRequestSchema = Schema.Struct({
  styleguide: Schema.instanceOf(File).annotate({
    description: 'Style guide file. Currently supported formats: .pdf, .docx, .txt',
  }),
})

export type AccountStyleGuideUploadRequest = Schema.Schema.Type<
  typeof AccountStyleGuideUploadRequestSchema
>

export const ActiveWidgetSchema = Schema.Struct({
  allow_hash_in_url: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, hash params are included in filenames. When false, params are ignored.',
    }),
  ),
  allow_query_in_url: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, query params are included in filenames. When false, params are ignored.',
    }),
  ),
  auto_detect_source_language: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  elements: Schema.optionalKey(
    Schema.String.annotate({ description: 'Continuous project exclusive elements and rules' }),
  ),
  follow_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specify whether we should follow the user around in your website and automatically translate pages.',
    }),
  ),
  force_cache_refresh_interval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
    }),
  ),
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
  language_mappings: Schema.optionalKey(
    Schema.String.annotate({ description: 'Continuous project language mappings' }),
  ),
  live: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
    }),
  ),
  modify_links: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  optimize_per_page: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.String.annotate({ description: 'Continuous project page rules' }),
  ),
  path_regex: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom regex for path-type URL mode.' }),
  ),
  position: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Options are "bottom-left", "bottom-right", "in-place"',
    }),
  ),
  query_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('locale'))).annotate({
    description: "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
  }),
  reboot_on_url_change: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, Active ecosystem reboots itself when url changes.',
    }),
  ),
  restricted_domains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "JSON string for a list of domains that this widget's API interactions are limited to.",
    }),
  ),
  sections: Schema.optionalKey(
    Schema.String.annotate({ description: 'Continuous project section rules' }),
  ),
  test_mode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
    }),
  ),
  theme: Schema.optionalKey(
    Schema.String.annotate({ description: '\\"light\\", \\"dark\\" OR custom JSON.' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token that you should use when you are using this widget on your website.',
    }),
  ),
  url_change_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
    }),
  ),
  url_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
    }),
  ),
  use_cache: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
    }),
  ),
  use_dummy_translations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
    }),
  ),
  variables: Schema.optionalKey(
    Schema.String.annotate({ description: 'Continuous project variable definitions' }),
  ),
})

export type ActiveWidget = Schema.Schema.Type<typeof ActiveWidgetSchema>

export const HrefSchema = Schema.Struct({ href: Schema.optionalKey(Schema.String) })

export type Href = Schema.Schema.Type<typeof HrefSchema>

export const LinksMetaSchema = Schema.Struct({ self: Schema.optionalKey(HrefSchema) })

export type LinksMeta = Schema.Schema.Type<typeof LinksMetaSchema>

export const PagingLinksMetaSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    next: Schema.optionalKey(Schema.String),
    previous: Schema.optionalKey(Schema.String),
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

export type PagingLinksMeta = Schema.Schema.Type<typeof PagingLinksMetaSchema>

export const PagingMetaSchema = Schema.Struct({
  paging: Schema.Struct({
    count: Schema.optionalKey(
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
    links: Schema.optionalKey(PagingLinksMetaSchema),
    page: Schema.Union([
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
      .pipe(Schema.withDecodingDefault(Effect.succeed(1n))),
    per_page: Schema.Union([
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
      .pipe(Schema.withDecodingDefault(Effect.succeed(10n))),
    total_count: Schema.optionalKey(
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
  }),
})

export type PagingMeta = Schema.Schema.Type<typeof PagingMetaSchema>

export const ActiveWidgetListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  widgets: Schema.optionalKey(Schema.Array(ActiveWidgetSchema)),
})

export type ActiveWidgetList = Schema.Schema.Type<typeof ActiveWidgetListSchema>

export const ActivityLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    comments: Schema.optionalKey(HrefSchema),
    project: Schema.optionalKey(HrefSchema),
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

export type ActivityLinks = Schema.Schema.Type<typeof ActivityLinksSchema>

export const ActivitySchema = Schema.Struct({
  activity_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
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
  links: Schema.optionalKey(ActivityLinksSchema),
  source_text: Schema.optionalKey(Schema.String.annotate({ description: 'Source text' })),
  target_text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target text of the activity, which is actually the translation of the source text.',
    }),
  ),
  translator: Schema.optionalKey(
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
      .annotate({
        description: 'Unique identifier of the translator/proofreader of this activity.',
      }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['translated', 'proofread']).annotate({
      description: "Currently there are two available activity types; 'translated', 'proofread'.",
    }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const ActivityListSchema = Schema.Struct({
  activities: Schema.optionalKey(Schema.Array(ActivitySchema)),
  meta: Schema.optionalKey(PagingMetaSchema),
})

export type ActivityList = Schema.Schema.Type<typeof ActivityListSchema>

export const FileAsDataSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base64 encoded contents of your file.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of your file' })),
})

export type FileAsData = Schema.Schema.Type<typeof FileAsDataSchema>

export const AddOrUpdateDocumentRequestSchema = Schema.Struct({
  document: Schema.optionalKey(FileAsDataSchema),
})

export type AddOrUpdateDocumentRequest = Schema.Schema.Type<typeof AddOrUpdateDocumentRequestSchema>

export const AddressSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  street: Schema.optionalKey(Schema.String),
  zip: Schema.optionalKey(Schema.String),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AnalyticsCollectionSchema = Schema.Struct({
  anonymousId: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  sessionId: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})

export type AnalyticsCollection = Schema.Schema.Type<typeof AnalyticsCollectionSchema>

export const AnalyticsTokenSchema = Schema.Struct({ jwt: Schema.optionalKey(Schema.String) })

export type AnalyticsToken = Schema.Schema.Type<typeof AnalyticsTokenSchema>

export const AsyncOperationStatusEnumSchema = Schema.Literals([
  'sent',
  'started',
  'completed',
  'failed',
]).pipe(Schema.withDecodingDefault(Effect.succeed('sent')))

export type AsyncOperationStatusEnum = Schema.Schema.Type<typeof AsyncOperationStatusEnumSchema>

export const AsyncOperationStatusSchema = Schema.Struct({
  duration: Schema.optionalKey(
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
      .annotate({ description: 'operation duration in milliseconds' }),
  ),
  key: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.Struct({})),
  status: Schema.optionalKey(AsyncOperationStatusEnumSchema),
})

export type AsyncOperationStatus = Schema.Schema.Type<typeof AsyncOperationStatusSchema>

export const AvailableVendorsFilterSchema = Schema.Struct({
  corporateId: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Corporate account ID to filter for vendor authorization',
    }),
  ),
  manualWorkPermission: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Filter vendors for manual work permission' }),
  ),
  sourceLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source language code' }),
  ),
  targetLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of target language codes.' }),
  ),
  types: Schema.optionalKey(
    Schema.Array(Schema.Literals(['translator', 'proofreader', 'both'])).annotate({
      description: 'List of vendor types',
    }),
  ),
})

export type AvailableVendorsFilter = Schema.Schema.Type<typeof AvailableVendorsFilterSchema>

export const BillingAddressSchema = (() => {
  const M0 = AddressSchema
  const M1 = Schema.Struct({
    name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description: 'addressing name, such as company name. used in billing address.',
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

export type BillingAddress = Schema.Schema.Type<typeof BillingAddressSchema>

export const BlogArticleLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    android: Schema.optionalKey(HrefSchema),
    header_image: Schema.optionalKey(HrefSchema),
    ios: Schema.optionalKey(HrefSchema),
    web: Schema.optionalKey(HrefSchema),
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

export type BlogArticleLinks = Schema.Schema.Type<typeof BlogArticleLinksSchema>

export const BlogArticleSchema = Schema.Struct({
  announcement_type: Schema.optionalKey(
    Schema.Literals(['article', 'case', 'famous-translators', 'sales']),
  ),
  author: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'Article content' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  excerpt: Schema.optionalKey(Schema.String.annotate({ description: 'Article excerpt' })),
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
  language: Schema.optionalKey(Schema.String.annotate({ description: 'language code' })),
  links: Schema.optionalKey(BlogArticleLinksSchema),
  slug: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  topic: Schema.optionalKey(Schema.String),
})

export type BlogArticle = Schema.Schema.Type<typeof BlogArticleSchema>

export const BlogArticleListSchema = Schema.Struct({
  articles: Schema.optionalKey(Schema.Array(BlogArticleSchema)),
  meta: Schema.optionalKey(PagingMetaSchema),
})

export type BlogArticleList = Schema.Schema.Type<typeof BlogArticleListSchema>

export const CMSchema = Schema.Struct({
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
})

export type CM = Schema.Schema.Type<typeof CMSchema>

export const LanguageScoreSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
)

export type LanguageScore = Schema.Schema.Type<typeof LanguageScoreSchema>

export const LanguagePairSchema = Schema.Struct({
  source_language: Schema.optionalKey(Schema.String),
  target_language: Schema.optionalKey(Schema.String),
})

export type LanguagePair = Schema.Schema.Type<typeof LanguagePairSchema>

export const UserLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    login_as: Schema.optionalKey(HrefSchema.annotate({ description: 'Exculusive users only' })),
    projects: Schema.optionalKey(HrefSchema.annotate({ description: 'client users only' })),
    responsivity: Schema.optionalKey(HrefSchema.annotate({ description: 'vendor users only' })),
    stats: Schema.optionalKey(HrefSchema),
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

export type UserLinks = Schema.Schema.Type<typeof UserLinksSchema>

export const SocialMediaSchema = Schema.Struct({
  facebook_url: Schema.optionalKey(Schema.String),
  linkedIn_url: Schema.optionalKey(Schema.String),
  twitter_url: Schema.optionalKey(Schema.String),
})

export type SocialMedia = Schema.Schema.Type<typeof SocialMediaSchema>

export const UserGroupSchema = Schema.Struct({
  corporate_id: Schema.optionalKey(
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
  name: Schema.optionalKey(Schema.String),
  permissions: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type UserGroup = Schema.Schema.Type<typeof UserGroupSchema>

export const ProfileSurveySchema = Schema.Struct({
  current_services: Schema.optionalKey(Schema.String),
  daily_proofreading_capacity: Schema.optionalKey(Schema.String),
  daily_translation_capacity: Schema.optionalKey(Schema.String),
  dtp_software: Schema.optionalKey(Schema.String),
  experience: Schema.optionalKey(Schema.String),
  is_certified_translator: Schema.optionalKey(Schema.String),
  is_sworn_translator: Schema.optionalKey(Schema.String),
  memoq: Schema.optionalKey(Schema.String),
  memsource: Schema.optionalKey(Schema.String),
  omegat: Schema.optionalKey(Schema.String),
  proofreader_experience: Schema.optionalKey(Schema.String),
  provides_creative_writing_service: Schema.optionalKey(Schema.String),
  provides_postedit_service: Schema.optionalKey(Schema.String),
  reference: Schema.optionalKey(Schema.String),
  sdl_trados: Schema.optionalKey(Schema.String),
  skype_id: Schema.optionalKey(Schema.String),
  smartcat: Schema.optionalKey(Schema.String),
  smartling: Schema.optionalKey(Schema.String),
  software: Schema.optionalKey(Schema.String),
  specialization: Schema.optionalKey(Schema.String),
  subtitle_edit: Schema.optionalKey(Schema.String),
  subtitle_workshop: Schema.optionalKey(Schema.String),
  translator_association: Schema.optionalKey(Schema.String),
  transsuite_2000: Schema.optionalKey(Schema.String),
  vendor_profile_lsp: Schema.optionalKey(Schema.String),
  wordbee: Schema.optionalKey(Schema.String),
  wordfast: Schema.optionalKey(Schema.String),
  work_type: Schema.optionalKey(Schema.String),
  work_with: Schema.optionalKey(Schema.String),
  working_as: Schema.optionalKey(Schema.String),
  working_timezone: Schema.optionalKey(Schema.String),
  xbench: Schema.optionalKey(Schema.String),
  xtm: Schema.optionalKey(Schema.String),
})

export type ProfileSurvey = Schema.Schema.Type<typeof ProfileSurveySchema>

export const TagSchema = Schema.String

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const UserSchema = Schema.Struct({
  billing: Schema.optionalKey(BillingAddressSchema),
  birthday: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  can_work_manual_files: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '\\@deprecated. use `vendor` key',
      jsonSchemaDeprecated: true,
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: '\\@deprecated. use mailing or billing key.',
      jsonSchemaDeprecated: true,
    }),
  ),
  client: Schema.optionalKey(
    Schema.Struct({
      corporate: Schema.optionalKey(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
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
          logo: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          phone_number: Schema.optionalKey(Schema.String),
        }),
      ),
      nps: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
      subjects: Schema.optionalKey(
        Schema.Record(
          Schema.String,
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
    }),
  ),
  corporate_id: Schema.optionalKey(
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
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: '\\@deprecated. use mailing or billing key.',
      jsonSchemaDeprecated: true,
    }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
  do_not_contact: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  has_pwd: Schema.optionalKey(Schema.Boolean),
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
  is_client: Schema.optionalKey(Schema.Boolean),
  is_developer: Schema.optionalKey(Schema.Boolean),
  is_proofreader: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '\\@deprecated. use `vendor` key',
      jsonSchemaDeprecated: true,
    }),
  ),
  is_prospect: Schema.optionalKey(Schema.Boolean),
  is_sales_person: Schema.optionalKey(Schema.Boolean),
  is_vendor: Schema.optionalKey(Schema.Boolean),
  language_pairs: Schema.optionalKey(
    Schema.Array(LanguagePairSchema).annotate({
      description: '\\@deprecated. use `vendor` key',
      jsonSchemaDeprecated: true,
    }),
  ),
  last_name: Schema.optionalKey(Schema.String),
  last_seen_online_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
  links: Schema.optionalKey(UserLinksSchema),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'User Locale' })),
  mailing: Schema.optionalKey(AddressSchema),
  name: Schema.optionalKey(Schema.String),
  native_language: Schema.optionalKey(
    Schema.String.annotate({
      description: '\\@deprecated. Native language of user',
      jsonSchemaDeprecated: true,
    }),
  ),
  nps: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: '\\@deprecated. use /stats endpoint for the current nps value.',
      jsonSchemaDeprecated: true,
    }),
  ),
  phone_number: Schema.optionalKey(Schema.String),
  profile_picture_path: Schema.optionalKey(Schema.String),
  social_media: Schema.optionalKey(SocialMediaSchema),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: '\\@deprecated. use mailing or billing key.',
      jsonSchemaDeprecated: true,
    }),
  ),
  status: Schema.optionalKey(Schema.String),
  street: Schema.optionalKey(
    Schema.String.annotate({
      description: '\\@deprecated. use mailing or billing key.',
      jsonSchemaDeprecated: true,
    }),
  ),
  timezone: Schema.optionalKey(Schema.String),
  tms_user_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '\\@deprecated. use `vendor` key',
      jsonSchemaDeprecated: true,
    }),
  ),
  user_groups: Schema.optionalKey(Schema.Array(UserGroupSchema)),
  vendor: Schema.optionalKey(
    Schema.Struct({
      can_work_manual_files: Schema.optionalKey(Schema.Boolean),
      email_open_rate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
      is_frozen: Schema.optionalKey(Schema.Boolean),
      is_proofreader: Schema.optionalKey(Schema.Boolean),
      language_pairs: Schema.optionalKey(Schema.Array(LanguagePairSchema)),
      native_language: Schema.optionalKey(
        Schema.String.annotate({ description: 'Native language of user' }),
      ),
      pam_tqs: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
      paypal_email: Schema.optionalKey(Schema.String),
      profile_survey: Schema.optionalKey(
        ProfileSurveySchema.annotate({ description: 'Vendor Profile Survey answers' }),
      ),
      require_1099: Schema.optionalKey(Schema.Boolean),
      tags: Schema.optionalKey(Schema.Array(TagSchema)),
      tms_user_name: Schema.optionalKey(Schema.String),
      vendor_type: Schema.optionalKey(Schema.String),
    }),
  ),
  zip_code: Schema.optionalKey(
    Schema.String.annotate({
      description: '\\@deprecated. use mailing or billing key. new key name is "zip".',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  help: Schema.optionalKey(Schema.String),
  http_code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ProjectLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    documents: Schema.optionalKey(HrefSchema),
    glossaries: Schema.optionalKey(HrefSchema),
    payment: Schema.optionalKey(HrefSchema),
    'quote-pdf': Schema.optionalKey(HrefSchema),
    styleguides: Schema.optionalKey(HrefSchema),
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

export type ProjectLinks = Schema.Schema.Type<typeof ProjectLinksSchema>

export const VendorProjectPairSchema = Schema.Struct({
  currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
  is_proofreader: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the vendor be able to proofred this pair',
    }),
  ),
  proofreader: Schema.optionalKey(UserSchema),
  proofreading_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  source_language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source language code' }),
  ),
  target_language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Target language code' }),
  ),
  translation_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type VendorProjectPair = Schema.Schema.Type<typeof VendorProjectPairSchema>

export const VendorProjectRoleSchema = Schema.Literals([
  'translator',
  'proofreader',
  'both',
]).annotate({
  description:
    "Currently authed vendor's role in this project. If vendor has already joined, this contains the role they joined the project with. If not joined yet, this is the role that they can join the project with.",
})

export type VendorProjectRole = Schema.Schema.Type<typeof VendorProjectRoleSchema>

export const ProjectSourceSchema = Schema.Literals(['api', 'web'])

export type ProjectSource = Schema.Schema.Type<typeof ProjectSourceSchema>

export const ProjectStatusSchema = Schema.Literals([
  'pending',
  'started',
  'completed',
  'translated',
  'proofread',
])

export type ProjectStatus = Schema.Schema.Type<typeof ProjectStatusSchema>

export const ProjectSchema = Schema.Struct({
  average_scores: Schema.optionalKey(Schema.Record(Schema.String, LanguageScoreSchema)),
  budget_code: Schema.optionalKey(Schema.String),
  callback_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Callback URL to notify when project status changed.' }),
  ),
  can_pam_manage: Schema.optionalKey(Schema.Boolean),
  client: Schema.optionalKey(
    UserSchema.annotate({
      description:
        'User entity for Client. This is only given when project is requested with detailed=true',
    }),
  ),
  cm_id: Schema.optionalKey(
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
      .annotate({ description: "Assigned admin's id" }),
  ),
  completed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  continuous_project_type: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
  custom: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Custom data provided while creating a new project.',
    }),
  ),
  delivery_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'A list of errors. Visible when creating a project and uploading your documents at the same time, in case of multiple errors.',
    }),
  ),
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
  is_api_project: Schema.optionalKey(Schema.Boolean),
  is_certified: Schema.optionalKey(Schema.Boolean),
  is_continuous: Schema.optionalKey(Schema.Boolean),
  is_manual: Schema.optionalKey(Schema.Boolean),
  links: Schema.optionalKey(ProjectLinksSchema),
  pairs: Schema.optionalKey(
    Schema.Array(VendorProjectPairSchema).annotate({
      description:
        "Currently authed vendor's available working language pairs in this project. Includes rates per language pair. Includes complex pair logic such as bilingualism, project reverse pair enforcement etc.",
    }),
  ),
  pivoted_projects: Schema.optionalKey(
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
    ).annotate({ description: 'Quote IDs of pivots' }),
  ),
  price: Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    base_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    base_currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
    currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
    usd_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'USD is our base pricing currency. If `currency` is different, this will help.',
      }),
    ),
  }),
  price_without_discount: Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    base_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    base_currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
    currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
    usd_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'USD is our base pricing currency. If `currency` is different, this will help.',
      }),
    ),
  }),
  role: Schema.optionalKey(VendorProjectRoleSchema),
  should_send_client_survey: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(
    ProjectSourceSchema.annotate({
      description:
        'The source platform where this project was first created. Current options are "api", "web".',
    }),
  ),
  source_language: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ProjectStatusSchema),
  subjects: Schema.optionalKey(Schema.Array(Schema.String)),
  target_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  tms_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TMS project name for this MW project. Requires privileged scope.',
    }),
  ),
  valid_until: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time. Available only if status is `pending`.' }),
  ),
  vendor_word_count: Schema.optionalKey(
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
  word_count: Schema.optionalKey(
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
  word_count_analysis: Schema.optionalKey(
    Schema.Struct({
      base: Schema.optionalKey(Schema.Number),
      duplicate: Schema.optionalKey(Schema.Number),
      exclusion: Schema.optionalKey(Schema.Number),
      final: Schema.optionalKey(Schema.Number),
      tm: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const CallbackResultSchema = Schema.Struct({
  data: Schema.optionalKey(ProjectSchema),
  result: Schema.optionalKey(
    Schema.String.annotate({ description: 'Callback response returned from `url`.' }),
  ),
  type: Schema.optionalKey(ProjectStatusSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL that received the callback.' }),
  ),
})

export type CallbackResult = Schema.Schema.Type<typeof CallbackResultSchema>

export const CancelProjectRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(Schema.String.annotate({ description: 'Cancellation reason' })),
})

export type CancelProjectRequest = Schema.Schema.Type<typeof CancelProjectRequestSchema>

export const ProofreaderWithLanguageSchema = Schema.Struct({
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'full name of the proofreader' }),
  ),
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'proofreader id' })),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'language code (i.e en-US)' }),
  ),
  vendor_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'link to the vendor that can be only used in motaword admin application',
    }),
  ),
})

export type ProofreaderWithLanguage = Schema.Schema.Type<typeof ProofreaderWithLanguageSchema>

export const ClientProfileSchema = Schema.Struct({
  account_creation_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  client_project_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'total project count that this client sent' }),
  ),
  corporate: Schema.optionalKey(Schema.String.annotate({ description: 'corporate name' })),
  corporate_id: Schema.optionalKey(Schema.Number.annotate({ description: 'corporate id' })),
  corporate_user_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'total user count in a corporation' }),
  ),
  frequent_file_extension: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the file extension for the files that usually this client sent',
    }),
  ),
  frequent_language_pairs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'frequent language pairs' }),
  ),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: 'full name of the client' })),
  growth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The answer for the question "Is there any growth for this corporate\'s spending". The values can be true, false or null if the corporate is oour client for less than 6 months',
    }),
  ),
  is_complex: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'the answer for the question "Is this client usually sent complex projects?"',
    }),
  ),
  last_12_months_spending: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "corporate's spending in twelve months" }),
  ),
  last_project: Schema.optionalKey(
    Schema.Number.annotate({ description: 'the quote number for the last project of this client' }),
  ),
  last_project_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'the creation date of the last project that is sent by this client',
    }),
  ),
  last_proofreaders: Schema.optionalKey(
    Schema.Array(ProofreaderWithLanguageSchema).annotate({
      description: 'list of prooofreaders for the target languages of last project',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'notes that is submited for this client and/or with her projects',
    }),
  ),
  nps: Schema.optionalKey(
    Schema.Struct({
      average: Schema.optionalKey(
        Schema.Struct({
          completed_surveys_count: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'total number of completed survey count by this client',
            }),
          ),
          score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'average score for all coompleted surveys' }),
          ),
        }).annotate({ description: 'information for all nps survey that this client completed' }),
      ),
      last: Schema.optionalKey(
        Schema.Struct({
          completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'last surveys completion date' }),
          ),
          score: Schema.optionalKey(
            Schema.Number.annotate({ description: 'score that the client gave us' }),
          ),
        }).annotate({ description: 'last survey info' }),
      ),
    }).annotate({ description: 'net promoter score info for this client' }),
  ),
  user_rank_in_project_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'rank of the user in all corporate users for project count. If the user is the most active user foor sending projects her rank is 1',
    }),
  ),
  user_rank_in_spending: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'rank of the user in all corporate users for total spending. If the user is the most active user for spending her rank is 1',
    }),
  ),
})

export type ClientProfile = Schema.Schema.Type<typeof ClientProfileSchema>

export const ClientProjectStatSchema = Schema.Struct({
  languages: Schema.optionalKey(Schema.Array(Schema.String)),
  month: Schema.optionalKey(Schema.String),
  number_of_projects: Schema.optionalKey(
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
  total_spending: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  week: Schema.optionalKey(Schema.String),
})

export type ClientProjectStat = Schema.Schema.Type<typeof ClientProjectStatSchema>

export const ClientProjectStatsSchema = Schema.Struct({
  stats: Schema.optionalKey(Schema.Array(ClientProjectStatSchema)),
})

export type ClientProjectStats = Schema.Schema.Type<typeof ClientProjectStatsSchema>

export const MonetarySchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
})

export type Monetary = Schema.Schema.Type<typeof MonetarySchema>

export const ClientStatsSchema = Schema.Struct({
  document_count: Schema.optionalKey(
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
  nps: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  started_project_count: Schema.optionalKey(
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
  total_discounted: Schema.optionalKey(MonetarySchema),
  total_project_count: Schema.optionalKey(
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
  total_spending: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  translator_count: Schema.optionalKey(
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
})

export type ClientStats = Schema.Schema.Type<typeof ClientStatsSchema>

export const LanguageStringStatSchema = Schema.Struct({
  project_string_count: Schema.optionalKey(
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
  source_language: Schema.optionalKey(Schema.String),
  tm_string_count: Schema.optionalKey(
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
})

export type LanguageStringStat = Schema.Schema.Type<typeof LanguageStringStatSchema>

export const ClientStringStatsSchema = Schema.Struct({
  language_counts: Schema.optionalKey(Schema.Array(LanguageStringStatSchema)),
  total_project_strings_count: Schema.optionalKey(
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
  total_tm_strings_count: Schema.optionalKey(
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
})

export type ClientStringStats = Schema.Schema.Type<typeof ClientStringStatsSchema>

export const ClientStringTranslationSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  resource: Schema.optionalKey(Schema.String),
  resource_id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.Literals(['Translated', 'Approved'])),
  target_language: Schema.optionalKey(Schema.String),
})

export type ClientStringTranslation = Schema.Schema.Type<typeof ClientStringTranslationSchema>

export const ClientStringWithTranslationsSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  translations: Schema.optionalKey(Schema.Array(ClientStringTranslationSchema)),
})

export type ClientStringWithTranslations = Schema.Schema.Type<
  typeof ClientStringWithTranslationsSchema
>

export const ClientStringsSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  strings: Schema.optionalKey(Schema.Array(ClientStringWithTranslationsSchema)),
})

export type ClientStrings = Schema.Schema.Type<typeof ClientStringsSchema>

export const CommentLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    activity: Schema.optionalKey(
      HrefSchema.annotate({
        description: 'Link to the activity to which this comment was submitted.',
      }),
    ),
    project: Schema.optionalKey(HrefSchema),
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

export type CommentLinks = Schema.Schema.Type<typeof CommentLinksSchema>

export const CommentSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment text.' }),
  commented_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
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
  links: Schema.optionalKey(CommentLinksSchema),
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentListSchema = Schema.Struct({
  activities: Schema.optionalKey(Schema.Array(CommentSchema)),
  meta: Schema.optionalKey(PagingMetaSchema),
})

export type CommentList = Schema.Schema.Type<typeof CommentListSchema>

export const CommissionSchema = Schema.Struct({
  amount: Schema.optionalKey(MonetarySchema),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
  status: Schema.optionalKey(
    Schema.Literals(['completed', 'unclaimed', 'failed', 'sent', 'waiting', 'waiting_invoice']),
  ),
})

export type Commission = Schema.Schema.Type<typeof CommissionSchema>

export const CommissionListSchema = Schema.Struct({
  commissions: Schema.optionalKey(Schema.Array(CommissionSchema)),
  meta: Schema.optionalKey(PagingMetaSchema),
})

export type CommissionList = Schema.Schema.Type<typeof CommissionListSchema>

export const CommissionStatsSchema = Schema.Struct({
  balance: Schema.optionalKey(MonetarySchema),
  paid: Schema.optionalKey(MonetarySchema),
  quote_total: Schema.optionalKey(MonetarySchema),
  total: Schema.optionalKey(MonetarySchema),
})

export type CommissionStats = Schema.Schema.Type<typeof CommissionStatsSchema>

export const ContinuousProjectLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    editors: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        HrefSchema.annotate({
          description: 'MotaWord editor link for this file, in this language code.',
        }),
      ),
    ),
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

export type ContinuousProjectLinks = Schema.Schema.Type<typeof ContinuousProjectLinksSchema>

export const SubscriptionSchema = Schema.Struct({
  downgrade: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Stripe downgradable plan' }),
  ),
  payment_method: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Stripe subscription plan payment card internal id',
    }),
  ),
  period_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Stripe plan period end' }),
  ),
  plan_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stripe subscription plan id' }),
  ),
  plan_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stripe subscription plan name' }),
  ),
  price: Schema.optionalKey(Schema.String.annotate({ description: 'Stripe plan price' })),
  products: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  schedule_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stripe Scheduled plan period end' }),
  ),
  schedule_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Stripe Scheduled start date' }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stripe subscription id for this project' }),
  ),
  upgrade: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Stripe upgradable plan' }),
  ),
  withTrial: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Stripe plan trial' })),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const ContinuousProjectSchema = Schema.Struct({
  analytics_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should we collect analytics data from Active for this continuous project?',
    }),
  ),
  auto_start_postedit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Immediately start post-editing project for translation requests that are applied MT.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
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
  is_enabled: Schema.optionalKey(Schema.Boolean),
  last_activity_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  links: Schema.optionalKey(ContinuousProjectLinksSchema),
  mt_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Immediately apply MT on translation requests if they are missing from TM.',
    }),
  ),
  mt_engine: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One of "MOTAWORD", "GOOGLE", "AMAZON", "MS". Default is "MOTAWORD".',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  postedit_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Get an instant quote for translation requests that are applied MT.',
    }),
  ),
  source_language: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of "a => ACTIVE", "i => INACTIVE", "d => DELETED", "c => SCHEDULED CANCELLATION", "p => SCHEDULED CHANGE"',
    }),
  ),
  subscription: Schema.optionalKey(SubscriptionSchema),
  target_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuous project type. We currently have only 2 types, NULL and "active".',
    }),
  ),
  word_count: Schema.optionalKey(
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
})

export type ContinuousProject = Schema.Schema.Type<typeof ContinuousProjectSchema>

export const ContinuousProjectCachedStringsSchema = Schema.Record(
  Schema.String,
  Schema.String,
).annotate({ description: 'source > target map of strings for translations' })

export type ContinuousProjectCachedStrings = Schema.Schema.Type<
  typeof ContinuousProjectCachedStringsSchema
>

export const ContinuousProjectLanguageCacheSchema = Schema.Struct({
  mt: Schema.optionalKey(ContinuousProjectCachedStringsSchema),
  nonparsed: Schema.optionalKey(ContinuousProjectCachedStringsSchema),
  tm: Schema.optionalKey(ContinuousProjectCachedStringsSchema),
}).annotate({ description: 'TM, MT and Nonparsed cache list for translations' })

export type ContinuousProjectLanguageCache = Schema.Schema.Type<
  typeof ContinuousProjectLanguageCacheSchema
>

export const ContinuousProjectCacheSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  translations: Schema.optionalKey(
    Schema.Record(Schema.String, ContinuousProjectLanguageCacheSchema),
  ),
}).annotate({ description: 'Continuous project cache for translations per target language.' })

export type ContinuousProjectCache = Schema.Schema.Type<typeof ContinuousProjectCacheSchema>

export const ContinuousProjectCostsSchema = Schema.Struct({
  mt: Schema.optionalKey(MonetarySchema),
  post_edit: Schema.optionalKey(MonetarySchema),
  saved: Schema.optionalKey(MonetarySchema),
  total: Schema.optionalKey(MonetarySchema),
})

export type ContinuousProjectCosts = Schema.Schema.Type<typeof ContinuousProjectCostsSchema>

export const DocumentLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    admins: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        HrefSchema.annotate({
          description: 'MotaWord admin link for this file, in this language code.',
        }),
      ),
    ),
    download: Schema.optionalKey(HrefSchema),
    editors: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        HrefSchema.annotate({
          description: 'MotaWord editor link for this file, in this language code.',
        }),
      ),
    ),
    'preview-box': Schema.optionalKey(
      HrefSchema.annotate({
        description:
          'Box.com URL to preview this document. This URL is temporary. You need to re-fetch the file to refresh the Box.com preview URL. Available for documents and style guides.',
      }),
    ),
    'preview-pdf': Schema.optionalKey(
      HrefSchema.annotate({
        description:
          'This is our fallback preview URL, providing a PDF file. Use this file to embed in your PDF viewer. Available for documents and style guides.',
      }),
    ),
    'preview-pdf-viewer': Schema.optionalKey(
      HrefSchema.annotate({
        description:
          'This is another version of preview-pdf, this time pointing to a preview viewer page on front application. This page requires authentication and comes with its own PDF viewer.',
      }),
    ),
    progress: Schema.optionalKey(
      HrefSchema.annotate({ description: 'Progress endpoint URL for this file' }),
    ),
    project: Schema.optionalKey(HrefSchema),
    strings: Schema.optionalKey(
      HrefSchema.annotate({ description: 'Strings endpoint URL for this file' }),
    ),
    thumbnail: Schema.optionalKey(
      HrefSchema.annotate({
        description:
          'Thumbnail preview URL of the document. If doc has a page structure, this is probably only the first page.',
      }),
    ),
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

export type DocumentLinks = Schema.Schema.Type<typeof DocumentLinksSchema>

export const ContinuousProjectDocumentSchema = Schema.Struct({
  billed_word_count: Schema.optionalKey(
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
  id: Schema.optionalKey(Schema.String),
  links: Schema.optionalKey(DocumentLinksSchema),
  name: Schema.optionalKey(Schema.String),
  post_edit_enabled: Schema.optionalKey(Schema.Boolean),
  project_id: Schema.optionalKey(Schema.String),
  source_language: Schema.optionalKey(Schema.String),
  target_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  word_count: Schema.optionalKey(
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
})

export type ContinuousProjectDocument = Schema.Schema.Type<typeof ContinuousProjectDocumentSchema>

export const ContinuousProjectDocumentListSchema = Schema.Struct({
  documents: Schema.optionalKey(Schema.Array(ContinuousProjectDocumentSchema)),
  meta: Schema.optionalKey(PagingMetaSchema),
})

export type ContinuousProjectDocumentList = Schema.Schema.Type<
  typeof ContinuousProjectDocumentListSchema
>

export const ContinuousProjectDocumentProgressBodySchema = Schema.Struct({
  documentName: Schema.optionalKey(Schema.String),
  filterByLanguage: Schema.optionalKey(Schema.String),
})

export type ContinuousProjectDocumentProgressBody = Schema.Schema.Type<
  typeof ContinuousProjectDocumentProgressBodySchema
>

export const ContinuousProjectDocumentStringsBodySchema = Schema.Struct({
  documentName: Schema.optionalKey(Schema.String),
})

export type ContinuousProjectDocumentStringsBody = Schema.Schema.Type<
  typeof ContinuousProjectDocumentStringsBodySchema
>

export const InvoiceLinksSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({
    corporate: Schema.optionalKey(HrefSchema),
    html: Schema.optionalKey(HrefSchema),
    json: Schema.optionalKey(HrefSchema),
    pdf: Schema.optionalKey(HrefSchema),
    project: Schema.optionalKey(HrefSchema),
    view: Schema.optionalKey(HrefSchema),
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

export type InvoiceLinks = Schema.Schema.Type<typeof InvoiceLinksSchema>

export const InvoiceSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Monetary amount' }),
  ),
  base_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Monetary amount' }),
  ),
  base_currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
  billing: Schema.optionalKey(BillingAddressSchema),
  currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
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
  invoice_no: Schema.optionalKey(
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
  invoiced_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  links: Schema.optionalKey(InvoiceLinksSchema),
  status: Schema.optionalKey(Schema.String),
})

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const ContinuousProjectInvoicesSchema = Schema.Struct({
  invoices: Schema.optionalKey(Schema.Array(InvoiceSchema)),
})

export type ContinuousProjectInvoices = Schema.Schema.Type<typeof ContinuousProjectInvoicesSchema>

export const ContinuousProjectLanguageSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  is_enabled: Schema.optionalKey(Schema.Boolean),
})

export type ContinuousProjectLanguage = Schema.Schema.Type<typeof ContinuousProjectLanguageSchema>

export const ProgressSubSchema = Schema.Struct({
  proofreading: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  translation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  word_count: Schema.optionalKey(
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
})

export type ProgressSub = Schema.Schema.Type<typeof ProgressSubSchema>

export const ProgressLinkSchema = (() => {
  const M0 = LinksMetaSchema
  const M1 = Schema.Struct({ project: Schema.optionalKey(HrefSchema) })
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

export type ProgressLink = Schema.Schema.Type<typeof ProgressLinkSchema>

export const ProgressSchema = (() => {
  const M0 = Schema.Struct({
    languages: Schema.optionalKey(Schema.Record(Schema.String, ProgressSubSchema)),
    links: Schema.optionalKey(ProgressLinkSchema),
    project_status: Schema.optionalKey(ProjectStatusSchema),
  })
  const M1 = ProgressSubSchema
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

export type Progress = Schema.Schema.Type<typeof ProgressSchema>

export const ContinuousProjectWordCountsSchema = Schema.Struct({
  mt: Schema.optionalKey(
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
  post_edit: Schema.optionalKey(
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
  total: Schema.optionalKey(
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
})

export type ContinuousProjectWordCounts = Schema.Schema.Type<
  typeof ContinuousProjectWordCountsSchema
>

export const ContinuousProjectProgressSchema = Schema.Struct({
  costs: Schema.optionalKey(ContinuousProjectCostsSchema),
  progress: Schema.optionalKey(ProgressSchema),
  word_counts: Schema.optionalKey(ContinuousProjectWordCountsSchema),
})

export type ContinuousProjectProgress = Schema.Schema.Type<typeof ContinuousProjectProgressSchema>

export const ContinuousProjectUpdateContentSchema = Schema.Struct({
  analytics_enabled: Schema.optionalKey(Schema.Boolean),
  auto_start_postedit: Schema.optionalKey(Schema.Boolean),
  is_enabled: Schema.optionalKey(Schema.Boolean),
  languages: Schema.optionalKey(Schema.Array(ContinuousProjectLanguageSchema)),
  mt_enabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  postedit_enabled: Schema.optionalKey(Schema.Boolean),
})

export type ContinuousProjectUpdateContent = Schema.Schema.Type<
  typeof ContinuousProjectUpdateContentSchema
>

export const ContinuousProjectsListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  projects: Schema.optionalKey(Schema.Array(ContinuousProjectSchema)),
})

export type ContinuousProjectsList = Schema.Schema.Type<typeof ContinuousProjectsListSchema>

export const CorporateAccountSchema = Schema.Struct({
  billing: Schema.optionalKey(BillingAddressSchema),
  domain: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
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
  logo: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  web_site: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated, use `domain`.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type CorporateAccount = Schema.Schema.Type<typeof CorporateAccountSchema>

export const CreditCardSchema = Schema.Struct({
  bin: Schema.optionalKey(Schema.String),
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
  is_default: Schema.optionalKey(Schema.Boolean),
  payment_code: Schema.optionalKey(Schema.String),
})

export type CreditCard = Schema.Schema.Type<typeof CreditCardSchema>

export const DeliveryPredictionInLanguageSchema = Schema.Struct({
  language: Schema.optionalKey(Schema.String),
  late: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true for late, false for on-time delivery' }),
  ),
  probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type DeliveryPredictionInLanguage = Schema.Schema.Type<
  typeof DeliveryPredictionInLanguageSchema
>

export const DeliveryPredictionPayloadSchema = Schema.Struct({
  projectId: Schema.optionalKey(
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
})

export type DeliveryPredictionPayload = Schema.Schema.Type<typeof DeliveryPredictionPayloadSchema>

export const DeliveryPredictionResponseSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(DeliveryPredictionInLanguageSchema)),
})

export type DeliveryPredictionResponse = Schema.Schema.Type<typeof DeliveryPredictionResponseSchema>

export const DeprecatedStringTranslationContentSchema = Schema.Struct({
  contents: Schema.optionalKey(Schema.Array(Schema.String)),
  source_language: Schema.optionalKey(Schema.String),
  target_languages: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type DeprecatedStringTranslationContent = Schema.Schema.Type<
  typeof DeprecatedStringTranslationContentSchema
>

export const ManualFileSchema = Schema.Struct({
  driveFileId: Schema.optionalKey(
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
  isProofread: Schema.optionalKey(Schema.Boolean),
  isTranslated: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(Schema.String),
  proofreadingFileId: Schema.optionalKey(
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
  translationFileId: Schema.optionalKey(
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
})

export type ManualFile = Schema.Schema.Type<typeof ManualFileSchema>

export const DocumentSchema = Schema.Struct({
  file_type: Schema.optionalKey(Schema.String.annotate({ description: 'Extension of the file' })),
  has_custom_package: Schema.optionalKey(Schema.Boolean),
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
  links: Schema.optionalKey(DocumentLinksSchema),
  manual_files: Schema.optionalKey(Schema.Array(ManualFileSchema)),
  name: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(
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
  review_in_manual_editor: Schema.optionalKey(Schema.Boolean),
  scheme: Schema.optionalKey(Schema.Struct({})),
  search_score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  source_language: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  target_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  uploaded_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
  word_count: Schema.optionalKey(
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
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentInSearchSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({ search_result_reason: Schema.optionalKey(Schema.String) })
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

export type DocumentInSearch = Schema.Schema.Type<typeof DocumentInSearchSchema>

export const DocumentListSchema = Schema.Struct({
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  meta: Schema.optionalKey(PagingMetaSchema),
})

export type DocumentList = Schema.Schema.Type<typeof DocumentListSchema>

export const DocumentSubjectsSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })

export type DocumentSubjects = Schema.Schema.Type<typeof DocumentSubjectsSchema>

export const LinkedSourceDocumentSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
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
      .annotate({ description: 'file size in bytes. optional.' }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['dropbox', 'googledrive', 'icloud']).annotate({
      description:
        'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type LinkedSourceDocument = Schema.Schema.Type<typeof LinkedSourceDocumentSchema>

export const DocumentUpdatesSchema = Schema.Struct({
  'documents[]': Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description: 'You can add as many files as you want in documents[] parameter.',
    }),
  ),
  'schemes[]': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
    }),
  ),
  'source-links[]': Schema.optionalKey(
    Schema.Array(LinkedSourceDocumentSchema).annotate({
      description:
        'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
    }),
  ),
})

export type DocumentUpdates = Schema.Schema.Type<typeof DocumentUpdatesSchema>

export const DocumentUploadRequestSchema = Schema.Struct({
  documents: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Single file data. The name is plural to provide a consistent naming convention.',
    }),
  ),
  schemes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
    }),
  ),
  'source-link': Schema.optionalKey(LinkedSourceDocumentSchema),
})

export type DocumentUploadRequest = Schema.Schema.Type<typeof DocumentUploadRequestSchema>

export const EarningSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('usd'))),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  status: Schema.optionalKey(Schema.Literals(['paid', 'pending', 'failed'])),
  words: Schema.optionalKey(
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
  words_approved: Schema.optionalKey(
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
  words_translated: Schema.optionalKey(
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
})

export type Earning = Schema.Schema.Type<typeof EarningSchema>

export const ProjectTQSSchema = Schema.Struct({
  is_above_average: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is this score above or below the average among other vendors in the same project?',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  strings_edited: Schema.optionalKey(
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
      .annotate({
        description:
          'The number of translated strings by this translator which was edited by a proofreader.',
      }),
  ),
  strings_translated: Schema.optionalKey(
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
      .annotate({ description: 'The number of translated strings by this translator.' }),
  ),
})

export type ProjectTQS = Schema.Schema.Type<typeof ProjectTQSSchema>

export const EarningWithTQSSchema = (() => {
  const M0 = EarningSchema
  const M1 = ProjectTQSSchema
  const M2 = Schema.Struct({
    project_id: Schema.optionalKey(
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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

export type EarningWithTQS = Schema.Schema.Type<typeof EarningWithTQSSchema>

export const EarningsSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Array(EarningWithTQSSchema)),
  ongoing: Schema.optionalKey(Schema.Array(EarningWithTQSSchema)),
  total: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type Earnings = Schema.Schema.Type<typeof EarningsSchema>

export const EmailSchema = Schema.Struct({ email: Schema.optionalKey(Schema.String) })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const FileNeedsVendorSchema = Schema.Struct({
  fileId: Schema.optionalKey(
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
  guid: Schema.optionalKey(Schema.String),
  projectId: Schema.optionalKey(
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
  reason: Schema.optionalKey(Schema.String),
  targetLanguage: Schema.optionalKey(Schema.Array(Schema.String)),
  taskType: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type FileNeedsVendor = Schema.Schema.Type<typeof FileNeedsVendorSchema>

export const SimpleModelSchema = Schema.Struct({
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
  name: Schema.optionalKey(Schema.String),
})

export type SimpleModel = Schema.Schema.Type<typeof SimpleModelSchema>

export const FilterContentsSchema = Schema.Struct({
  budget_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  categories: Schema.optionalKey(Schema.Array(Schema.String)),
  clients: Schema.optionalKey(Schema.Array(SimpleModelSchema)),
  documents: Schema.optionalKey(Schema.Array(SimpleModelSchema)),
  projects: Schema.optionalKey(Schema.Array(SimpleModelSchema)),
  severities: Schema.optionalKey(Schema.Array(Schema.String)),
  source_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  subjects: Schema.optionalKey(Schema.Array(Schema.String)),
  target_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  vendors: Schema.optionalKey(Schema.Array(SimpleModelSchema)),
})

export type FilterContents = Schema.Schema.Type<typeof FilterContentsSchema>

export const FilterDatesSchema = Schema.Struct({
  date_from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  date_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
})

export type FilterDates = Schema.Schema.Type<typeof FilterDatesSchema>

export const FilterVendorRequestSchema = Schema.Struct({
  clients: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  communication_channel: Schema.optionalKey(Schema.Array(Schema.String)),
  corporate_ids_for_auth: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  corporates: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  country: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.optionalKey(Schema.String),
  current_services: Schema.optionalKey(Schema.Array(Schema.String)),
  daily_proofreading_capacity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  daily_translation_capacity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  destination_languages: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  dtp_software: Schema.optionalKey(Schema.Array(Schema.String)),
  email_address: Schema.optionalKey(Schema.String),
  experience: Schema.optionalKey(Schema.Array(Schema.String)),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  is_certified_translator: Schema.optionalKey(Schema.Boolean),
  is_sworn_translator: Schema.optionalKey(Schema.Boolean),
  language_pairs: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
  ),
  last_name: Schema.optionalKey(Schema.String),
  last_online: Schema.optionalKey(Schema.String),
  last_worked: Schema.optionalKey(Schema.String),
  memoq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  memsource: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  min_tqs: Schema.optionalKey(Schema.Number),
  omegat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  project_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  proofreader_experience: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  provides_creative_writing_service: Schema.optionalKey(Schema.Boolean),
  provides_postedit_service: Schema.optionalKey(Schema.Boolean),
  quote_file_subjects: Schema.optionalKey(Schema.Array(Schema.String)),
  reference: Schema.optionalKey(Schema.String),
  sdl_trados: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  search: Schema.optionalKey(Schema.String),
  skype_id: Schema.optionalKey(Schema.String),
  smartcat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  smartling: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  source_languages: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  specialization: Schema.optionalKey(Schema.Array(Schema.String)),
  status: Schema.optionalKey(Schema.Array(Schema.String)),
  subtitle_edit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  subtitle_workshop: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  translator_association: Schema.optionalKey(Schema.String),
  transsuite_2000: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_working_timezone: Schema.optionalKey(Schema.Array(Schema.String)),
  vendor_profile_lsp: Schema.optionalKey(Schema.String),
  vendor_tags: Schema.optionalKey(Schema.Array(Schema.String)),
  vendor_type: Schema.optionalKey(Schema.Array(Schema.String)),
  vendor_working_timezone: Schema.optionalKey(Schema.Array(Schema.String)),
  word_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  wordbee: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  wordfast: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  work_type: Schema.optionalKey(Schema.String),
  work_with: Schema.optionalKey(Schema.String),
  working_as: Schema.optionalKey(Schema.Array(Schema.String)),
  xbench: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xtm: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type FilterVendorRequest = Schema.Schema.Type<typeof FilterVendorRequestSchema>

export const FormatsSchema = Schema.Struct({
  documents: Schema.optionalKey(
    Schema.Struct({
      extensions: Schema.optionalKey(Schema.Array(Schema.String)),
      mimes: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  glossaries: Schema.optionalKey(
    Schema.Struct({ extensions: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  styleguides: Schema.optionalKey(
    Schema.Struct({ extensions: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export type Formats = Schema.Schema.Type<typeof FormatsSchema>

export const GetQuotesForDocumentsBodySchema = Schema.Struct({
  files: Schema.optionalKey(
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
})

export type GetQuotesForDocumentsBody = Schema.Schema.Type<typeof GetQuotesForDocumentsBodySchema>

export const GetQuotesForLanguagesBodySchema = Schema.Struct({
  languages: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GetQuotesForLanguagesBody = Schema.Schema.Type<typeof GetQuotesForLanguagesBodySchema>

export const GlossarySchema = Schema.Struct({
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
  links: Schema.optionalKey(DocumentLinksSchema),
  name: Schema.optionalKey(Schema.String),
  uploaded_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
})

export type Glossary = Schema.Schema.Type<typeof GlossarySchema>

export const GlossaryListSchema = Schema.Struct({
  glossaries: Schema.optionalKey(Schema.Array(GlossarySchema)),
  meta: Schema.optionalKey(PagingMetaSchema),
})

export type GlossaryList = Schema.Schema.Type<typeof GlossaryListSchema>

export const GlossaryUploadRequestSchema = Schema.Struct({
  glossaries: Schema.instanceOf(File).annotate({
    description:
      'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
  }),
})

export type GlossaryUploadRequest = Schema.Schema.Type<typeof GlossaryUploadRequestSchema>

export const InstantContentsTranslationResultSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'a map of source string > translated string.',
    }),
  ),
})

export type InstantContentsTranslationResult = Schema.Schema.Type<
  typeof InstantContentsTranslationResultSchema
>

export const InstantFilesTranslationResultSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'a map of source file name > base64-encoded translated file.',
    }),
  ),
})

export type InstantFilesTranslationResult = Schema.Schema.Type<
  typeof InstantFilesTranslationResultSchema
>

export const InstantTranslationFilterSchema = Schema.Struct({
  skipMt: Schema.optionalKey(Schema.Array(Schema.String)),
  skipPostEdit: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type InstantTranslationFilter = Schema.Schema.Type<typeof InstantTranslationFilterSchema>

export const InstantTranslationRequestSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(FileAsDataSchema).annotate({
      description: 'You can add as many files as you want in documents parameter.',
    }),
  ),
  filters: Schema.optionalKey(InstantTranslationFilterSchema),
  meta: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
    }),
  ),
})

export type InstantTranslationRequest = Schema.Schema.Type<typeof InstantTranslationRequestSchema>

export const InstantTranslationResultSchema = Schema.Union([
  InstantContentsTranslationResultSchema,
  InstantFilesTranslationResultSchema,
])

export type InstantTranslationResult = Schema.Schema.Type<typeof InstantTranslationResultSchema>

export const IntegrationsTokenSchema = Schema.Struct({ token: Schema.optionalKey(Schema.String) })

export type IntegrationsToken = Schema.Schema.Type<typeof IntegrationsTokenSchema>

export const InvitedVendorSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String.annotate({ description: 'Action to be taken' })),
  email_open_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Email opening rate of the vendor' }),
  ),
  is_entered: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Did the vendor enter the given project' }),
  ),
  is_get_paid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is vendor get ever paid?' }),
  ),
  is_worked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Did the vendor work on the given project' }),
  ),
  is_worked_in_any_project: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Vendors working status in any project' }),
  ),
  last_project_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Last project date' }),
  ),
  project_status_when_interacted: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Project translation percentage when interacted with the vendor',
    }),
  ),
  registration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Registration date' }),
  ),
  responsiveness: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Responsiveness of the vendor' }),
  ),
  user_id: Schema.optionalKey(Schema.Number.annotate({ description: 'Id in the Users' })),
  vendor_id: Schema.optionalKey(Schema.Number.annotate({ description: 'Id in the Vendors' })),
  vendor_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the vendor' }),
  ),
  vendor_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the vendor in the given project namely translator or proofreader',
    }),
  ),
})

export type InvitedVendor = Schema.Schema.Type<typeof InvitedVendorSchema>

export const InvitedVendorsByLanguageSchema = Schema.Struct({
  invited_vendors: Schema.optionalKey(
    Schema.Array(InvitedVendorSchema).annotate({
      description: 'Invited vendors for this target language',
    }),
  ),
  target_language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Target Language that the vendors invited for' }),
  ),
})

export type InvitedVendorsByLanguage = Schema.Schema.Type<typeof InvitedVendorsByLanguageSchema>

export const LanguageSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LanguagePairsReportSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  report: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        language_pair: Schema.optionalKey(
          Schema.Struct({
            source_language: Schema.optionalKey(Schema.String),
            target_language: Schema.optionalKey(Schema.String),
          }),
        ),
        spending: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        word_count: Schema.optionalKey(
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
      }),
    ),
  ),
})

export type LanguagePairsReport = Schema.Schema.Type<typeof LanguagePairsReportSchema>

export const ListOrderTypeSchema = Schema.Literals(['asc', 'desc'])

export type ListOrderType = Schema.Schema.Type<typeof ListOrderTypeSchema>

export const LocationUpdateContentSchema = Schema.Struct({
  lat: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Latitude of location' }),
  lon: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Longitude of location' }),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type LocationUpdateContent = Schema.Schema.Type<typeof LocationUpdateContentSchema>

export const MachineTranslatedStringsSchema = Schema.Struct({
  cost: Schema.optionalKey(MonetarySchema),
  strings: Schema.optionalKey(Schema.Array(ClientStringWithTranslationsSchema)),
})

export type MachineTranslatedStrings = Schema.Schema.Type<typeof MachineTranslatedStringsSchema>

export const NewProjectSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    }),
  ),
  coupon_code: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code to redeem' })),
  custom: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
    }),
  ),
  'documents[]': Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
    }),
  ),
  'glossaries[]': Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Optional. Only one glossary is supported at the moment.',
    }),
  ),
  source_language: Schema.optionalKey(Schema.String),
  'styleguides[]': Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
    }),
  ),
  'target_languages[]': Schema.optionalKey(Schema.Array(Schema.String)),
})

export type NewProject = Schema.Schema.Type<typeof NewProjectSchema>

export const NewSalesActivitySchema = Schema.Struct({
  subject: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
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
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Activity Type' })),
})

export type NewSalesActivity = Schema.Schema.Type<typeof NewSalesActivitySchema>

export const NotificationSubscriptionSchema = Schema.Struct({
  device: Schema.optionalKey(
    Schema.Literals([
      'iOS',
      'Android',
      'Chrome',
      'Firefox',
      'Safari',
      'Edge',
      'Amazon',
      'WindowsPhone',
      'Windows',
      'MacOS',
    ]),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'OneSignal calls this "player ID".' }),
  ),
  type: Schema.Literal('OneSignal').pipe(Schema.withDecodingDefault(Effect.succeed('OneSignal'))),
})

export type NotificationSubscription = Schema.Schema.Type<typeof NotificationSubscriptionSchema>

export const OperationStatusEnumSchema = Schema.Literals(['success', 'error']).pipe(
  Schema.withDecodingDefault(Effect.succeed('success')),
)

export type OperationStatusEnum = Schema.Schema.Type<typeof OperationStatusEnumSchema>

export const OperationStatusSchema = Schema.Struct({
  status: Schema.optionalKey(OperationStatusEnumSchema),
})

export type OperationStatus = Schema.Schema.Type<typeof OperationStatusSchema>

export const PackageStatusEnumSchema = Schema.Literals([
  'started',
  'packaging',
  'completed',
]).annotate({
  description:
    "The status of translation packaging. Possible values are 'started', 'packaging', 'completed'. When completed, you can make a /download call to download the last translation package.",
})

export type PackageStatusEnum = Schema.Schema.Type<typeof PackageStatusEnumSchema>

export const PackageStatusSchema = Schema.Struct({
  status: Schema.optionalKey(PackageStatusEnumSchema),
})

export type PackageStatus = Schema.Schema.Type<typeof PackageStatusSchema>

export const PackageSchema = (() => {
  const M0 = PackageStatusSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the unique package tracking key. You can use this key to track the current progress of the translation packaging with /package/check call.',
      }),
    ),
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

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const PamMessageSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'the message to be sent' })),
  recipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'name of the recipients in the channel' }),
  ),
  slots: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'contexts for next message' }),
  ),
  thread_id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the thread' })),
  thread_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'the key for thread_id default is project' }),
  ),
})

export type PamMessage = Schema.Schema.Type<typeof PamMessageSchema>

export const PasswordUpdateContentSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String.annotate({ description: 'New Password' })),
})

export type PasswordUpdateContent = Schema.Schema.Type<typeof PasswordUpdateContentSchema>

export const PaymentInfoSchema = Schema.Struct({
  billing: Schema.optionalKey(BillingAddressSchema),
  card: Schema.optionalKey(CreditCardSchema),
  cards: Schema.optionalKey(Schema.Array(CreditCardSchema)),
  corporate: Schema.optionalKey(
    Schema.Struct({
      allow_api_invoicing: Schema.optionalKey(Schema.Boolean),
      allow_payment_code: Schema.optionalKey(Schema.Boolean),
      auto_charge: Schema.optionalKey(Schema.Boolean),
      billing: Schema.optionalKey(BillingAddressSchema),
      card: Schema.optionalKey(CreditCardSchema),
      contact_email_address: Schema.optionalKey(Schema.String),
      payment_code: Schema.optionalKey(Schema.String),
    }),
  ),
  shared_card: Schema.optionalKey(CreditCardSchema),
})

export type PaymentInfo = Schema.Schema.Type<typeof PaymentInfoSchema>

export const PermissionSchema = Schema.String

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const PermissionListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  permissions: Schema.optionalKey(Schema.Array(PermissionSchema)),
})

export type PermissionList = Schema.Schema.Type<typeof PermissionListSchema>

export const PopularLanguagePairsSchema = Schema.Struct({
  pairs: Schema.optionalKey(Schema.Array(LanguagePairSchema)),
})

export type PopularLanguagePairs = Schema.Schema.Type<typeof PopularLanguagePairsSchema>

export const ProfilePictureUploadSchema = Schema.Struct({
  profile_picture: Schema.instanceOf(File).annotate({
    description: 'Profile picture file contents. Accepted extensions are png, jpg.',
  }),
})

export type ProfilePictureUpload = Schema.Schema.Type<typeof ProfilePictureUploadSchema>

export const ProjectCompletionReportSchema = Schema.Struct({
  admin_user_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "Assigned admin's user id" }),
  ),
  completion_report_data: Schema.optionalKey(Schema.Array(InvitedVendorsByLanguageSchema)),
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'internal id of the project' })),
  quote_id: Schema.optionalKey(Schema.Number.annotate({ description: 'quote id of the project' })),
})

export type ProjectCompletionReport = Schema.Schema.Type<typeof ProjectCompletionReportSchema>

export const ProjectIdSchema = Schema.Struct({
  'internal-id': Schema.optionalKey(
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
  'public-id': Schema.optionalKey(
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
})

export type ProjectId = Schema.Schema.Type<typeof ProjectIdSchema>

export const ProjectInSearchSchema = (() => {
  const M0 = ProjectSchema
  const M1 = Schema.Struct({ search_result_reason: Schema.optionalKey(Schema.String) })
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

export type ProjectInSearch = Schema.Schema.Type<typeof ProjectInSearchSchema>

export const ProjectLaunchResponseEnumSchema = Schema.Literal('started')

export type ProjectLaunchResponseEnum = Schema.Schema.Type<typeof ProjectLaunchResponseEnumSchema>

export const ProjectLaunchResponseSchema = Schema.Struct({
  status: Schema.optionalKey(ProjectLaunchResponseEnumSchema),
})

export type ProjectLaunchResponse = Schema.Schema.Type<typeof ProjectLaunchResponseSchema>

export const ProjectListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  projects: Schema.optionalKey(Schema.Array(ProjectSchema)),
})

export type ProjectList = Schema.Schema.Type<typeof ProjectListSchema>

export const ProjectPaymentSchema = Schema.Struct({
  bin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
    }),
  ),
  budget_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional with corporate accounts. Not available for others.',
    }),
  ),
  card_id: Schema.optionalKey(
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
      .annotate({
        description:
          'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
      }),
  ),
  payment_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. `corporate` payment method requires this.s' }),
  ),
  payment_method: Schema.optionalKey(
    Schema.Literals(['corporate', 'client', 'app', 'credit', 'corporate_card']).annotate({
      description:
        "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
    }),
  ),
  stripe_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
    }),
  ),
})

export type ProjectPayment = Schema.Schema.Type<typeof ProjectPaymentSchema>

export const ProjectUpdateSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    }),
  ),
  coupon_code: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code to redeem' })),
  custom: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
    }),
  ),
  source_language: Schema.optionalKey(Schema.String),
  'target_languages[]': Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ProjectUpdate = Schema.Schema.Type<typeof ProjectUpdateSchema>

export const QaEntrySchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(Schema.String),
  docId: Schema.optionalKey(Schema.String),
  editorLink: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(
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
  inSource: Schema.optionalKey(Schema.Boolean),
  isCurrent: Schema.optionalKey(Schema.Boolean),
  module: Schema.optionalKey(Schema.String),
  projectId: Schema.optionalKey(SimpleModelSchema),
  severity: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  sourceLanguage: Schema.optionalKey(SimpleModelSchema),
  start: Schema.optionalKey(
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
  state: Schema.optionalKey(Schema.String),
  targetLanguage: Schema.optionalKey(SimpleModelSchema),
  translation: Schema.optionalKey(Schema.String),
  uniqueKey: Schema.optionalKey(Schema.String),
  vendor: Schema.optionalKey(SimpleModelSchema),
})

export type QaEntry = Schema.Schema.Type<typeof QaEntrySchema>

export const QaFilterSchema = Schema.Struct({
  budget_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  categories: Schema.optionalKey(Schema.Array(Schema.String)),
  clients: Schema.optionalKey(Schema.Array(Schema.Number)),
  date_from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  date_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  documents: Schema.optionalKey(Schema.Array(Schema.Number)),
  projects: Schema.optionalKey(Schema.Array(Schema.Number)),
  severities: Schema.optionalKey(Schema.Array(Schema.String)),
  source_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  subjects: Schema.optionalKey(Schema.Array(Schema.String)),
  target_languages: Schema.optionalKey(Schema.Array(Schema.String)),
  vendors: Schema.optionalKey(Schema.Array(Schema.Number)),
})

export type QaFilter = Schema.Schema.Type<typeof QaFilterSchema>

export const QaWarningsSchema = Schema.Struct({
  report: Schema.optionalKey(Schema.Array(QaEntrySchema)),
})

export type QaWarnings = Schema.Schema.Type<typeof QaWarningsSchema>

export const RegeneratePreviewResponseSchema = Schema.Struct({
  link: Schema.optionalKey(HrefSchema),
  source: Schema.optionalKey(Schema.String),
})

export type RegeneratePreviewResponse = Schema.Schema.Type<typeof RegeneratePreviewResponseSchema>

export const ReportContentSchema = Schema.Struct({
  activity_type: Schema.optionalKey(Schema.String.annotate({ description: 'Activity Type' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Report Message' })),
})

export type ReportContent = Schema.Schema.Type<typeof ReportContentSchema>

export const ReportFilterSchema = Schema.Struct({
  budget_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'budget code filter. valid for corporate accounts only.',
    }),
  ),
  date_from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  date_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  source_languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of source language codes.' }),
  ),
  target_languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of target language codes.' }),
  ),
  users: Schema.optionalKey(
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
    ).annotate({ description: 'List of corporate user IDs. Valid for corporate accounts only.' }),
  ),
})

export type ReportFilter = Schema.Schema.Type<typeof ReportFilterSchema>

export const ResponsivitySchema = Schema.Struct({
  invited: Schema.optionalKey(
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
  month: Schema.optionalKey(Schema.String),
  notEntered: Schema.optionalKey(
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
  onlyEntered: Schema.optionalKey(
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
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  week: Schema.optionalKey(Schema.String),
  worked: Schema.optionalKey(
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
})

export type Responsivity = Schema.Schema.Type<typeof ResponsivitySchema>

export const ResponsivityListSchema = Schema.Struct({
  links: Schema.optionalKey(LinksMetaSchema),
  responsivity: Schema.optionalKey(Schema.Array(ResponsivitySchema)),
})

export type ResponsivityList = Schema.Schema.Type<typeof ResponsivityListSchema>

export const SalesActivitySchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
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
      .annotate({ description: 'timestamp' }),
  ),
  created_by: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type SalesActivity = Schema.Schema.Type<typeof SalesActivitySchema>

export const SalesActivitiesSchema = Schema.Struct({
  activities: Schema.optionalKey(Schema.Array(SalesActivitySchema)),
})

export type SalesActivities = Schema.Schema.Type<typeof SalesActivitiesSchema>

export const SalesActivityTypeSchema = Schema.Literals(['EMAIL', 'NOTE', 'INCOMING_EMAIL', 'TASK'])

export type SalesActivityType = Schema.Schema.Type<typeof SalesActivityTypeSchema>

export const StringTranslationStateSchema = Schema.Literals(['Approved', 'Translated'])

export type StringTranslationState = Schema.Schema.Type<typeof StringTranslationStateSchema>

export const StringInSearchSchema = Schema.Struct({
  file_id: Schema.optionalKey(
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
  internal_project_id: Schema.optionalKey(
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
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  project_id: Schema.optionalKey(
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
  search_score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  source: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(StringTranslationStateSchema),
  string_id: Schema.optionalKey(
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
  target: Schema.optionalKey(Schema.String),
  targets: Schema.optionalKey(Schema.Array(Schema.String)),
  tm_name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals(['LOCAL_PROJECT', 'IMPORTED_TM']).annotate({
      description:
        'String search result typ from ZNT. Options are LOCAL_PROJECT, IMPORTED_TM. Imported TM results should probably not be visible to end users.',
    }),
  ),
})

export type StringInSearch = Schema.Schema.Type<typeof StringInSearchSchema>

export const SearchEverywhereResultSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  result: Schema.optionalKey(
    Schema.Struct({
      documents: Schema.optionalKey(Schema.Array(DocumentInSearchSchema)),
      projects: Schema.optionalKey(Schema.Array(ProjectInSearchSchema)),
      strings: Schema.optionalKey(Schema.Array(StringInSearchSchema)),
    }),
  ),
})

export type SearchEverywhereResult = Schema.Schema.Type<typeof SearchEverywhereResultSchema>

export const SingleStringSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'source string content' })),
  file_id: Schema.optionalKey(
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
  id: Schema.optionalKey(Schema.String),
})

export type SingleString = Schema.Schema.Type<typeof SingleStringSchema>

export const VendorEarningStatsSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'total amount of USD that this user has earned in the platform so far.',
    }),
  ),
})

export type VendorEarningStats = Schema.Schema.Type<typeof VendorEarningStatsSchema>

export const VendorProjectStatsSchema = Schema.Struct({
  invited: Schema.optionalKey(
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
      .annotate({
        description:
          'total number of projects that this user was invited to. TODO this key is to replace "total" key due to naming ambiguity.',
      }),
  ),
  total: Schema.optionalKey(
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
      .annotate({ description: 'total number of projects that this user was invited to.' }),
  ),
  worked: Schema.optionalKey(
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
      .annotate({ description: 'total number of projects that this user actually worked on.' }),
  ),
})

export type VendorProjectStats = Schema.Schema.Type<typeof VendorProjectStatsSchema>

export const VendorWordStatsSchema = Schema.Struct({
  approved: Schema.optionalKey(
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
      .annotate({ description: 'total number of words that this user has approved so far.' }),
  ),
  translated: Schema.optionalKey(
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
      .annotate({ description: 'total number of words that this user has translated so far.' }),
  ),
})

export type VendorWordStats = Schema.Schema.Type<typeof VendorWordStatsSchema>

export const VendorStatsSchema = Schema.Struct({
  earnings: Schema.optionalKey(VendorEarningStatsSchema),
  projects: Schema.optionalKey(VendorProjectStatsSchema),
  words: Schema.optionalKey(VendorWordStatsSchema),
})

export type VendorStats = Schema.Schema.Type<typeof VendorStatsSchema>

export const StatsSchema = Schema.Struct({
  client: Schema.optionalKey(ClientStatsSchema),
  vendor: Schema.optionalKey(VendorStatsSchema),
})

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const StringTranslationSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'source string content' })),
  id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(StringTranslationStateSchema),
})

export type StringTranslation = Schema.Schema.Type<typeof StringTranslationSchema>

export const StringWithTranslationsSchema = (() => {
  const M0 = SingleStringSchema
  const M1 = Schema.Struct({
    translations: Schema.optionalKey(Schema.Record(Schema.String, StringTranslationSchema)),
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

export type StringWithTranslations = Schema.Schema.Type<typeof StringWithTranslationsSchema>

export const StringListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  translations: Schema.optionalKey(Schema.Array(StringWithTranslationsSchema)),
})

export type StringList = Schema.Schema.Type<typeof StringListSchema>

export const StyleGuideSchema = Schema.Struct({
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
  links: Schema.optionalKey(DocumentLinksSchema),
  name: Schema.optionalKey(Schema.String),
  uploaded_at: Schema.optionalKey(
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
      .annotate({ description: 'Unix epoch time' }),
  ),
})

export type StyleGuide = Schema.Schema.Type<typeof StyleGuideSchema>

export const StyleGuideListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  styleguides: Schema.optionalKey(Schema.Array(StyleGuideSchema)),
})

export type StyleGuideList = Schema.Schema.Type<typeof StyleGuideListSchema>

export const StyleGuideUploadRequestSchema = Schema.Struct({
  styleguides: Schema.instanceOf(File).annotate({
    description:
      'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
  }),
})

export type StyleGuideUploadRequest = Schema.Schema.Type<typeof StyleGuideUploadRequestSchema>

export const SurveyAnswerSchema = Schema.Struct({
  answer: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(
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
  question_answer_id: Schema.optionalKey(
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
  question_id: Schema.optionalKey(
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
})

export type SurveyAnswer = Schema.Schema.Type<typeof SurveyAnswerSchema>

export const SurveyAnswersSchema = Schema.Struct({
  answers: Schema.optionalKey(Schema.Array(SurveyAnswerSchema)),
})

export type SurveyAnswers = Schema.Schema.Type<typeof SurveyAnswersSchema>

export const SurveyQuestionSchema = Schema.Struct({
  answers: Schema.optionalKey(Schema.Array(SimpleModelSchema)),
  question: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      format: Schema.optionalKey(Schema.String),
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
      question: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  question_answers: Schema.optionalKey(Schema.Array(SimpleModelSchema)),
})

export type SurveyQuestion = Schema.Schema.Type<typeof SurveyQuestionSchema>

export const SurveyQuestionsSchema = Schema.Array(SurveyQuestionSchema)

export type SurveyQuestions = Schema.Schema.Type<typeof SurveyQuestionsSchema>

export const SuspendUserRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Suspension reason for vendor' }),
  ),
})

export type SuspendUserRequest = Schema.Schema.Type<typeof SuspendUserRequestSchema>

export const TokenSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  expires_in: Schema.optionalKey(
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
  refresh_token: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  token_type: Schema.optionalKey(Schema.String),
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
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const TokenErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    account_status: Schema.optionalKey(
      Schema.Literals([
        'registered',
        'email_confirmed',
        'deleted',
        'suspended',
        'rejected',
        'approved',
        'resume',
        'webinar',
        'course',
      ]),
    ),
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

export type TokenError = Schema.Schema.Type<typeof TokenErrorSchema>

export const TokenRequestSchema = Schema.Struct({
  grant_type: Schema.String.annotate({
    description:
      "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
  }),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MW Account password (to be used in password grant type)',
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refresh token value for refresh token flow.' }),
  ),
  scope: Schema.String.annotate({
    description: "Authorization scope. Use 'privileged' for private endpoints.",
  }),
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
      )
      .annotate({ description: 'Value for user_id grant type flow.' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'MW Account email (to be used in password grant type)' }),
  ),
})

export type TokenRequest = Schema.Schema.Type<typeof TokenRequestSchema>

export const TranslationMemoryUnitSchema = Schema.Struct({
  sourceLanguage: Schema.optionalKey(Schema.String),
  sourceText: Schema.optionalKey(Schema.String),
  targetLanguage: Schema.optionalKey(Schema.String),
  targetText: Schema.optionalKey(Schema.String),
})

export type TranslationMemoryUnit = Schema.Schema.Type<typeof TranslationMemoryUnitSchema>

export const UpdatePaymentInfoSchema = (() => {
  const M0 = AddressSchema
  const M1 = Schema.Struct({
    bin: Schema.optionalKey(Schema.String),
    save_as_corporate_primary: Schema.optionalKey(Schema.Boolean),
    share_with_corporate_users: Schema.optionalKey(Schema.Boolean),
    stripeToken: Schema.optionalKey(Schema.String),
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

export type UpdatePaymentInfo = Schema.Schema.Type<typeof UpdatePaymentInfoSchema>

export const UseAsDraftPayloadSchema = Schema.Struct({
  fromFileId: Schema.optionalKey(Schema.Number),
  fromManualTranslationFileId: Schema.optionalKey(Schema.Number),
  toManualTranslationFileId: Schema.optionalKey(Schema.Number),
})

export type UseAsDraftPayload = Schema.Schema.Type<typeof UseAsDraftPayloadSchema>

export const UseAsRegularPayloadSchema = Schema.Struct({
  allowOriginalFilePreview: Schema.optionalKey(Schema.Boolean),
  allowReviewInManualEditor: Schema.optionalKey(Schema.Boolean),
  disableInvitations: Schema.optionalKey(Schema.Boolean),
  fromManualTranslationFileId: Schema.optionalKey(Schema.Number),
  hideNumbers: Schema.optionalKey(Schema.Boolean),
  recreate: Schema.optionalKey(Schema.Boolean),
})

export type UseAsRegularPayload = Schema.Schema.Type<typeof UseAsRegularPayloadSchema>

export const UserGroupListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  user_groups: Schema.optionalKey(Schema.Array(UserGroupSchema)),
})

export type UserGroupList = Schema.Schema.Type<typeof UserGroupListSchema>

export const UserListSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
})

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const UserUpdateContentSchema = (() => {
  const M0 = AddressSchema
  const M1 = Schema.Struct({
    birthday: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    email: Schema.optionalKey(Schema.String.annotate({ description: 'Optional. User e-mail.' })),
    first_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional. User first name.' }),
    ),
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
        .annotate({ description: 'Optional. ID of the user being updated.' }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional. User last name.' }),
    ),
    notifications: Schema.optionalKey(
      Schema.Struct({
        phone_number: Schema.optionalKey(
          Schema.String.annotate({ description: 'User phone number' }),
        ),
        sms_enabled: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'User sms notification setting' }),
        ),
      }).annotate({ description: 'Notification settings' }),
    ),
    notify: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Notify new user account creation with login information and MotaWord introduction.',
      }),
    ),
    paypal_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional. Vendor paypal e-mail' }),
    ),
    require_1099: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Optional. Whether this vendor requires 1099 form in US for their earnings.',
      }),
    ),
    user_groups: Schema.optionalKey(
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
      ).annotate({ description: 'A list of user group IDs' }),
    ),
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

export type UserUpdateContent = Schema.Schema.Type<typeof UserUpdateContentSchema>

export const UsersReportSchema = Schema.Struct({
  meta: Schema.optionalKey(PagingMetaSchema),
  report: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        spending: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        user: Schema.optionalKey(UserSchema),
        word_count: Schema.optionalKey(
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
      }),
    ),
  ),
})

export type UsersReport = Schema.Schema.Type<typeof UsersReportSchema>

export const VendorWithNeedsSchema = Schema.Struct({
  matchedNeeds: Schema.optionalKey(Schema.Array(FileNeedsVendorSchema)),
  userId: Schema.optionalKey(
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
})

export type VendorWithNeeds = Schema.Schema.Type<typeof VendorWithNeedsSchema>

export const VendorInvitationListSchema = Schema.Struct({
  vendors: Schema.optionalKey(Schema.Array(VendorWithNeedsSchema)),
})

export type VendorInvitationList = Schema.Schema.Type<typeof VendorInvitationListSchema>

export const VendorTagSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type VendorTag = Schema.Schema.Type<typeof VendorTagSchema>

export const WebhookSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    }),
  ),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const MwoAuthSecurityScheme = {
  description: 'OAuth2 authentication, Client Credentials flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: '/token',
      refreshUrl: '/token',
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
    clientCredentials: {
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
    password: {
      refreshUrl: '/token',
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
  },
  type: 'oauth2',
}

export const getHandler = defineHandler({ response: Schema.toStandardSchemaV1(Schema.Struct({})) })

export const getAsyncDownloadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
})

export const getBlogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String),
      fallback: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlogArticleListSchema),
})

export const deleteCacheKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getCommissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CommissionListSchema),
})

export const postCommissionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportFilterSchema),
  response: Schema.toStandardSchemaV1(CommissionListSchema),
})

export const getContinuousProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.NullOr(Schema.Literal('active')).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('active')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContinuousProjectsListSchema),
})

export const postContinuousProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ContinuousProjectSchema),
  response: Schema.toStandardSchemaV1(ContinuousProjectSchema),
})

export const getContinuousProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContinuousProjectSchema),
})

export const postContinuousProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContinuousProjectUpdateContentSchema),
  response: Schema.toStandardSchemaV1(ContinuousProjectSchema),
})

export const deleteContinuousProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getContinuousProjectsIdAnalyticsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalyticsTokenSchema),
})

export const postContinuousProjectsIdCollectAnalyticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsCollectionSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postContinuousProjectsIdCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postContinuousProjectsIdDocumentsQuoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetQuotesForDocumentsBodySchema),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postContinuousProjectsIdDocumentsDocumentIdCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postContinuousProjectsIdDocumentsDocumentIdQuoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postContinuousProjectsIdLanguagesQuoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetQuotesForLanguagesBodySchema),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postContinuousProjectsIdLanguagesTargetLanguageCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      targetLanguage: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postContinuousProjectsIdLanguagesTargetLanguageQuoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      targetLanguage: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const getContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const putContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const postContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const deleteContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const putContinuousProjectsIdSubscriptionPaymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const postContinuousProjectsIdTranslateTargetLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      targetLanguage: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(InstantTranslationRequestSchema),
  response: Schema.toStandardSchemaV1(InstantTranslationResultSchema),
})

export const getContinuousProjectsProjectIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filterByLanguage: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ContinuousProjectDocumentListSchema),
})

export const postContinuousProjectsProjectIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddOrUpdateDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema),
})

export const postContinuousProjectsProjectIdDocumentsProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContinuousProjectDocumentProgressBodySchema),
  response: Schema.toStandardSchemaV1(ProgressSchema),
})

export const postContinuousProjectsProjectIdDocumentsStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContinuousProjectDocumentStringsBodySchema),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema),
})

export const postContinuousProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddOrUpdateDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema),
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filterByLanguage: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProgressSchema),
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getContinuousProjectsProjectIdInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContinuousProjectInvoicesSchema),
})

export const getContinuousProjectsProjectIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filterByLanguage: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ContinuousProjectProgressSchema),
})

export const getContinuousProjectsProjectIdStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getContinuousProjectsProjectIdStringsCachedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      flatten: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContinuousProjectCacheSchema),
})

export const deleteContinuousProjectsProjectIdStringsCachedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String),
      file_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postContinuousProjectsProjectIdStringsRecacheTmsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String),
      file_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getContinuousProjectsProjectIdWidgetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActiveWidgetListSchema),
})

export const postContinuousProjectsProjectIdWidgetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActiveWidgetSchema),
  response: Schema.toStandardSchemaV1(ActiveWidgetSchema),
})

export const getContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      widgetId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActiveWidgetSchema),
})

export const postContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      widgetId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActiveWidgetSchema),
  response: Schema.toStandardSchemaV1(ActiveWidgetSchema),
})

export const deleteContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      widgetId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postContinuousProjectsProjectIdWidgetsWidgetIdResetTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      widgetId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActiveWidgetSchema),
})

export const getCorporateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CorporateAccountSchema),
})

export const getCorporatePermissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PermissionListSchema),
})

export const getCorporateUserGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserGroupListSchema),
})

export const postCorporateUserGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserGroupSchema),
  response: Schema.toStandardSchemaV1(UserGroupSchema),
})

export const getCorporateUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postCorporateUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserUpdateContentSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getCorporatesAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CorporateAccountSchema)),
})

export const getCorporatesCorporateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      corporateId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CorporateAccountSchema),
})

export const getCorporatesCorporateIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      corporateId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionListSchema),
})

export const getCorporatesCorporateIdUserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      corporateId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserGroupListSchema),
})

export const postCorporatesCorporateIdUserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      corporateId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserGroupSchema),
  response: Schema.toStandardSchemaV1(UserGroupSchema),
})

export const getCorporatesCorporateIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      corporateId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const deleteDeleteAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      recent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
      type_filter: Schema.Literals([
        'ALL',
        'TEXT_DOCUMENTS',
        'PRESENTATIONS',
        'SPREADSHEETS',
        'PDFS',
        'IMAGES',
        'SUBTITLES',
        'DESIGNS',
        'LOCALIZATION',
        'WEB',
        'STYLE_GUIDES',
        'GLOSSARIES',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
      language_code: Schema.optionalKey(Schema.String),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      order_by: Schema.Literals(['id', 'updated_at', 'created_at', 'name']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
      ),
      order_type: ListOrderTypeSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['preview', 'editors']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const getDocumentsSubjectsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentSubjectsSchema)),
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String })),
  response: Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema),
})

export const getDocumentsDocumentIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProgressSchema),
})

export const postDocumentsDocumentIdRegeneratePreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RegeneratePreviewResponseSchema),
})

export const getDocumentsDocumentIdSimilarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['preview', 'editors']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const postDocumentsDocumentIdUseAsDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UseAsDraftPayloadSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postDocumentsDocumentIdUseAsRegularHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UseAsRegularPayloadSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postDowngradeProofreaderHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getEarningsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EarningsSchema),
})

export const getFormatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postFreezeAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getGlossaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postGlossaryHandler = defineHandler({
  form: Schema.toStandardSchemaV1(AccountGlossaryUploadRequestSchema),
  json: Schema.toStandardSchemaV1(AccountGlossaryUploadRequestSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getIntegrationsTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IntegrationsTokenSchema),
})

export const postInvitationVendorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(FileNeedsVendorSchema)),
  response: Schema.toStandardSchemaV1(VendorInvitationListSchema),
})

export const getLanguagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LanguageSchema)),
})

export const postLocationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LocationUpdateContentSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postMakeProofreaderHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const postMeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserUpdateContentSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postMlDeliveryPredictionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeliveryPredictionPayloadSchema),
  response: Schema.toStandardSchemaV1(DeliveryPredictionResponseSchema),
})

export const postNotificationsSubscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationSubscriptionSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postNotificationsUnsubscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationSubscriptionSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postPamChatHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PamMessageSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getPamProfilesClientClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientProfileSchema),
})

export const getPamProjectsProjectIdCompletionReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectCompletionReportSchema),
})

export const postPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordUpdateContentSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getPaymentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PaymentInfoSchema),
})

export const postPaymentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdatePaymentInfoSchema),
  response: Schema.toStandardSchemaV1(PaymentInfoSchema),
})

export const postPaymentResetCorporatePaymentCodeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CreditCardSchema),
})

export const postPaymentToggleCorporateAutoChargeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getPaymentCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cardId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditCardSchema),
})

export const deletePaymentCardIdDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cardId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postPaymentCardIdResetPaymentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cardId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditCardSchema),
})

export const getPermissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PermissionListSchema),
})

export const postProfilePictureHandler = defineHandler({
  form: Schema.toStandardSchemaV1(ProfilePictureUploadSchema),
  json: Schema.toStandardSchemaV1(ProfilePictureUploadSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      'status[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              ProjectStatusSchema.annotate({
                description:
                  'progress-related project status enums are not supported, such as "translated", "proofread".',
              }),
            ),
          ),
        ),
      ),
      with_pending: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      with_started: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      with_completed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      order_by: Schema.Literals(['id', 'status', 'delivery', 'price']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id')),
      ),
      order_type: ListOrderTypeSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['client', 'vendor']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postProjectsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      callback_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        }),
      ),
      coupon_code: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon code to redeem' }),
      ),
      custom: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
        }),
      ),
      'documents[]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
        }),
      ),
      'glossaries[]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'Optional. Only one glossary is supported at the moment.',
        }),
      ),
      source_language: Schema.optionalKey(Schema.String),
      'styleguides[]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
        }),
      ),
      'target_languages[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NewProjectSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getProjectsFromInternalIdProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectIdSchema),
})

export const getProjectsVendorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      joined: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      completed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const getProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['client', 'vendor', 'score']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const putProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      callback_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        }),
      ),
      coupon_code: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon code to redeem' }),
      ),
      custom: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
        }),
      ),
      source_language: Schema.optionalKey(Schema.String),
      'target_languages[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectUpdateSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postProjectsIdAssignCmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CMSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsIdCallbackActionTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      actionType: Schema.Literals(['translated', 'proofread', 'completed']),
    }),
  ),
  response: Schema.toStandardSchemaV1(CallbackResultSchema),
})

export const postProjectsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelProjectRequestSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postProjectsIdDeliverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProjectsIdDownloadLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      language: Schema.String,
    }),
  ),
})

export const postProjectsIdEmailQuoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsIdInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getProjectsIdInvoiceHtmlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProjectsIdInvoicePdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postProjectsIdLaunchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectPaymentSchema),
  response: Schema.toStandardSchemaV1(ProjectLaunchResponseSchema),
})

export const postProjectsIdPackageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      async: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
})

export const getProjectsIdPackageCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(PackageStatusSchema),
})

export const postProjectsIdPackageLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      language: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      async: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PackageSchema),
})

export const getProjectsIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProgressSchema),
})

export const postProjectsIdRecreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postProjectsIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportContentSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsIdSalesActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      excludeOwner: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(SalesActivityTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesActivitiesSchema),
})

export const postProjectsIdSalesActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      subject: Schema.optionalKey(Schema.String),
      timestamp: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'Activity Type' })),
    }),
  ),
  json: Schema.toStandardSchemaV1(NewSalesActivitySchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const putProjectsIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const postProjectsIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteProjectsIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsProjectIdActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivityListSchema),
})

export const getProjectsProjectIdActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      activityId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivitySchema),
})

export const postProjectsProjectIdActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      activityId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment: Schema.String.annotate({ description: 'Comment text.' }),
      commented_at: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'Unix epoch time' }),
      ),
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      links: Schema.optionalKey(CommentLinksSchema),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getProjectsProjectIdActivitiesActivityIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      activityId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentListSchema),
})

export const getProjectsProjectIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentListSchema),
})

export const getProjectsProjectIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['preview', 'editors']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const postProjectsProjectIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'documents[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
        ).annotate({
          description: 'You can add as many files as you want in documents[] parameter.',
        }),
      ),
      'schemes[]': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
        }),
      ),
      'source-links[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                size: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({ description: 'file size in bytes. optional.' }),
                ),
                source: Schema.optionalKey(
                  Schema.Literals(['dropbox', 'googledrive', 'icloud']).annotate({
                    description:
                      'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
              }),
            ),
          ),
        ).annotate({
          description:
            'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DocumentUpdatesSchema),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const getProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['preview', 'editors']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const postProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      documents: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Single file data. The name is plural to provide a consistent naming convention.',
        }),
      ),
      schemes: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
        }),
      ),
      'source-link': Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'file size in bytes. optional.' }),
          ),
          source: Schema.optionalKey(
            Schema.Literals(['dropbox', 'googledrive', 'icloud']).annotate({
              description:
                'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DocumentUploadRequestSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const deleteProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsProjectIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getProjectsProjectIdDocumentsDocumentIdTranslationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        documentId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        language: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        certified: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  })

export const getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      documentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      language: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getProjectsProjectIdGlossariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GlossaryListSchema),
})

export const postProjectsProjectIdGlossariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(GlossaryUploadRequestSchema),
  json: Schema.toStandardSchemaV1(GlossaryUploadRequestSchema),
  response: Schema.toStandardSchemaV1(GlossarySchema),
})

export const getProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      glossaryId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GlossarySchema),
})

export const putProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      glossaryId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(GlossaryUploadRequestSchema),
  json: Schema.toStandardSchemaV1(GlossaryUploadRequestSchema),
  response: Schema.toStandardSchemaV1(GlossarySchema),
})

export const deleteProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      glossaryId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsProjectIdGlossariesGlossaryIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      glossaryId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getProjectsProjectIdStringsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const postProjectsProjectIdStringsPackageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      async: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('tmx'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const getProjectsProjectIdStringsPackageStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const postProjectsProjectIdStringsLanguageCodePackageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      languageCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      async: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('tmx'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const getProjectsProjectIdStringsLanguageCodePackageStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      languageCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const getProjectsProjectIdStringsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      language: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getProjectsProjectIdStyleguidesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('preview'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StyleGuideListSchema),
})

export const postProjectsProjectIdStyleguidesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(StyleGuideUploadRequestSchema),
  json: Schema.toStandardSchemaV1(StyleGuideUploadRequestSchema),
  response: Schema.toStandardSchemaV1(StyleGuideListSchema),
})

export const getProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      styleGuideId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('preview'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StyleGuideSchema),
})

export const putProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      styleGuideId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(StyleGuideUploadRequestSchema),
  json: Schema.toStandardSchemaV1(StyleGuideUploadRequestSchema),
  response: Schema.toStandardSchemaV1(StyleGuideSchema),
})

export const deleteProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      styleGuideId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getProjectsProjectIdStyleguidesStyleGuideIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      styleGuideId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getProjectsProjectIdTranslationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getProjectsProjectIdTranslationsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      language: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(StringListSchema),
})

export const getProjectsProjectIdVendorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postReportsFilterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FilterDatesSchema),
  response: Schema.toStandardSchemaV1(FilterContentsSchema),
})

export const postReportsLanguagePairsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportFilterSchema),
  response: Schema.toStandardSchemaV1(LanguagePairsReportSchema),
})

export const postReportsProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportFilterSchema),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postReportsQaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QaFilterSchema),
  response: Schema.toStandardSchemaV1(QaWarningsSchema),
})

export const postReportsUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportFilterSchema),
  response: Schema.toStandardSchemaV1(UsersReportSchema),
})

export const postResendEmailConfirmationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = OperationStatusSchema
      const M1 = Schema.Struct({
        status: Schema.Literals(['success', 'already_confirmed']).pipe(
          Schema.withDecodingDefault(Effect.succeed('success')),
        ),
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
    })(),
  ),
})

export const getResponsivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.Literals(['monthly', 'weekly']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('monthly')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponsivityListSchema),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      'include[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['projects', 'documents', 'strings']))),
        ),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchEverywhereResultSchema),
})

export const postSearchDocumentsReindexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const getSearchDocumentsReindexStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const getStatsHandler = defineHandler({ response: Schema.toStandardSchemaV1(StatsSchema) })

export const getStatsCommissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CommissionStatsSchema),
})

export const postStatsCommissionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportFilterSchema),
  response: Schema.toStandardSchemaV1(CommissionStatsSchema),
})

export const getStatsPopularPairsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PopularLanguagePairsSchema),
})

export const getStatsProjectsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ClientProjectStatsSchema),
})

export const getStatsStringsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ClientStringStatsSchema),
})

export const getStringsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_language: Schema.optionalKey(Schema.String),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientStringsSchema),
})

export const putStringsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TranslationMemoryUnitSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postStringsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeprecatedStringTranslationContentSchema),
  response: Schema.toStandardSchemaV1(MachineTranslatedStringsSchema),
})

export const postStringsLanguageCodePackageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ languageCode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      async: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      email: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const getStringsLanguageCodePackageStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ languageCode: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
  response: Schema.toStandardSchemaV1(AsyncOperationStatusSchema),
})

export const getStyleguideHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postStyleguideHandler = defineHandler({
  form: Schema.toStandardSchemaV1(AccountStyleGuideUploadRequestSchema),
  json: Schema.toStandardSchemaV1(AccountStyleGuideUploadRequestSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getSurveysScopeTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attach_answers_for_project: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SurveyQuestionsSchema),
})

export const postSurveysScopeTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String, type: Schema.String })),
  json: Schema.toStandardSchemaV1(SurveyAnswersSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getSwaggerHandler = defineHandler({})

export const postTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.String.annotate({
        description:
          "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
      }),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'MW Account password (to be used in password grant type)',
        }),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Refresh token value for refresh token flow.' }),
      ),
      scope: Schema.String.annotate({
        description: "Authorization scope. Use 'privileged' for private endpoints.",
      }),
      user_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'Value for user_id grant type flow.' }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description: 'MW Account email (to be used in password grant type)',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TokenRequestSchema),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const postUnfreezeAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUserGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserGroupListSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      user_type: Schema.Literals(['vendor', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      search: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notify: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersAvailableVendorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'with[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('user'))),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AvailableVendorsFilterSchema),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postUsersFilterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      order_by: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FilterVendorRequestSchema),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postUsersSendPasswordReminderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmailSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUsersTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(VendorTagSchema)),
})

export const getUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserUpdateContentSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUserIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const deleteUserIdDeleteAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUserIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      recent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
      type_filter: Schema.Literals([
        'ALL',
        'TEXT_DOCUMENTS',
        'PRESENTATIONS',
        'SPREADSHEETS',
        'PDFS',
        'IMAGES',
        'SUBTITLES',
        'DESIGNS',
        'LOCALIZATION',
        'WEB',
        'STYLE_GUIDES',
        'GLOSSARIES',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
      language_code: Schema.optionalKey(Schema.String),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      order_by: Schema.Literals(['id', 'updated_at', 'created_at', 'name']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
      ),
      order_type: ListOrderTypeSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const postUserIdDowngradeProofreaderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUserIdEarningsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EarningsSchema),
})

export const postUserIdFreezeAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postUserIdMakeProofreaderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postUserIdNotificationsSubscribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationSubscriptionSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postUserIdNotificationsUnsubscribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationSubscriptionSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUserIdPaymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentInfoSchema),
})

export const postUserIdPaymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentInfoSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUserIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionListSchema),
})

export const postUserIdProfilePictureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(ProfilePictureUploadSchema),
  json: Schema.toStandardSchemaV1(ProfilePictureUploadSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUserIdProjectsVendorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      joined: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      completed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postUserIdRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postUserIdResendEmailConfirmationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = OperationStatusSchema
        const M1 = Schema.Struct({
          status: Schema.Literal('success').pipe(
            Schema.withDecodingDefault(Effect.succeed('success')),
          ),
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
      })(),
      (() => {
        const M0 = OperationStatusSchema
        const M1 = Schema.Struct({
          status: Schema.Literal('already_confirmed').pipe(
            Schema.withDecodingDefault(Effect.succeed('already_confirmed')),
          ),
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
      })(),
    ]),
  ),
})

export const getUserIdResponsivityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.Literals(['monthly', 'weekly']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('monthly')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponsivityListSchema),
})

export const getUserIdStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatsSchema),
})

export const getUserIdStatsPopularPairsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PopularLanguagePairsSchema),
})

export const getUserIdStatsProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientProjectStatsSchema),
})

export const postUserIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SuspendUserRequestSchema),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const postUserIdUnfreezeAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationStatusSchema),
})

export const getUserIdUserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserGroupListSchema),
})

export const postUserIdUserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActiveWidgetSchema),
  response: Schema.toStandardSchemaV1(UserGroupListSchema),
})
