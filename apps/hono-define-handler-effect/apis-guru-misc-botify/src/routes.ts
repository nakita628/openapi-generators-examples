import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserSchema = Schema.Struct({
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  date_joined: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '', readOnly: false }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  is_organization: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  login: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  status: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  url: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const AnalysisSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  date_created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '', readOnly: false }),
  ),
  date_finished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '', readOnly: false }),
  ),
  date_last_modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of last modified analysis', readOnly: false }),
  ),
  date_launched: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '', readOnly: false }),
  ),
  features: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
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
      .annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  slug: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  status: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  url: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  urls_done: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  urls_in_queue: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  user: UserSchema,
})

export type Analysis = Schema.Schema.Type<typeof AnalysisSchema>

export const AnalysisDetailSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  date_finished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '', readOnly: false }),
  ),
  date_last_modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of last modified analysis', readOnly: false }),
  ),
  date_launched: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '', readOnly: false }),
  ),
  failures: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  features: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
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
      .annotate({ description: '', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  red_button_domain: Schema.optionalKey(
    Schema.String.annotate({ description: '', readOnly: false }),
  ),
  slug: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  url: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  urls_done: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  urls_in_queue: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  user: UserSchema,
})

export type AnalysisDetail = Schema.Schema.Type<typeof AnalysisDetailSchema>

export const CrawlDatamodelFieldSchema = Schema.Struct({
  group: Schema.String.annotate({ description: '', readOnly: false }),
  id: Schema.String.annotate({ description: '', readOnly: false }),
  multiple: Schema.Boolean.annotate({ description: '', readOnly: false }),
  name: Schema.String.annotate({ description: '', readOnly: false }),
  permissions: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  subtype: Schema.String.annotate({ description: '', readOnly: false }),
  type: Schema.String.annotate({ description: '', readOnly: false }),
})

export type CrawlDatamodelField = Schema.Schema.Type<typeof CrawlDatamodelFieldSchema>

export const CrawlDatamodelGroupSchema = Schema.Struct({
  id: Schema.String.annotate({ description: '', readOnly: false }),
  name: Schema.String.annotate({ description: '', readOnly: false }),
})

export type CrawlDatamodelGroup = Schema.Schema.Type<typeof CrawlDatamodelGroupSchema>

export const CrawlDatamodelSchema = Schema.Struct({
  fields: Schema.Array(CrawlDatamodelFieldSchema).annotate({ description: '', readOnly: false }),
  groups: Schema.Array(CrawlDatamodelGroupSchema).annotate({ description: '', readOnly: false }),
})

export type CrawlDatamodel = Schema.Schema.Type<typeof CrawlDatamodelSchema>

export const CrawlOrphanURLsSchema = Schema.Struct({
  url: Schema.String.annotate({ description: '', readOnly: false }),
  visits: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
})

export type CrawlOrphanURLs = Schema.Schema.Type<typeof CrawlOrphanURLsSchema>

export const CrawlStatisticsSchema = Schema.Struct({
  depth_current: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  last_upd_dt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: '', readOnly: false }),
  pages_dones: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  pages_dones_2xx: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  pages_dones_3xx: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  pages_dones_4xx: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  pages_dones_5xx: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  pages_dones_networkerror: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  pages_dones_xxx: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  pages_known: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
})

export type CrawlStatistics = Schema.Schema.Type<typeof CrawlStatisticsSchema>

export const CrawlStatisticsTimePointSchema = Schema.Struct({
  count: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: '', readOnly: false }),
})

export type CrawlStatisticsTimePoint = Schema.Schema.Type<typeof CrawlStatisticsTimePointSchema>

export const CrawlStatisticsTimeSchema = Schema.Struct({
  avg_delay: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
  avg_size: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
  frequency: Schema.String.annotate({ description: '', readOnly: false }),
  http_code_2xx: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
  http_code_3xx: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
  http_code_4xx: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
  http_code_5xx: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
  http_code_xxx: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
  last_update_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: '', readOnly: false }),
  new_urls: Schema.Array(CrawlStatisticsTimePointSchema).annotate({
    description: '',
    readOnly: false,
  }),
})

export type CrawlStatisticsTime = Schema.Schema.Type<typeof CrawlStatisticsTimeSchema>

export const CrawlStatisticsUrlsSchema = Schema.Struct({
  content_type: Schema.String.annotate({ description: '', readOnly: false }),
  date: Schema.String.annotate({ description: '', readOnly: false }),
  delay_first_byte: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  delay_last_byte: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  gzip: Schema.Boolean.annotate({ description: '', readOnly: false }),
  http: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  length: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  redirects_to: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  url: Schema.String.annotate({ description: '', readOnly: false }),
})

export type CrawlStatisticsUrls = Schema.Schema.Type<typeof CrawlStatisticsUrlsSchema>

export const UrlsQuerySchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  ),
  filters: Schema.optionalKey(Schema.Struct({}).annotate({ description: '', readOnly: false })),
  sort: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: '', readOnly: false }),
  ),
})

export type UrlsQuery = Schema.Schema.Type<typeof UrlsQuerySchema>

export const CsvExportStatusSchema = Schema.Struct({
  area: Schema.optionalKey(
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
      .annotate({ description: '', readOnly: false }),
  ),
  date_created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '', readOnly: true }),
  ),
  job_id: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  job_status: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  job_url: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  nb_results: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      )
      .annotate({ description: '', readOnly: false }),
  ),
  query: UrlsQuerySchema,
  results: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
})

export type CsvExportStatus = Schema.Schema.Type<typeof CsvExportStatusSchema>

export const DefaultSchema = Schema.Struct({})

export type Default = Schema.Schema.Type<typeof DefaultSchema>

export const DefaultPayloadSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      error_code: Schema.optionalKey(Schema.String.annotate({ description: 'Error Code' })),
      error_detail: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'If available, detailed error' }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Error Message' })),
    }),
  ),
}).annotate({
  description: 'default payload for object for all HTTP codes that are not covered individually',
})

export type DefaultPayload = Schema.Schema.Type<typeof DefaultPayloadSchema>

export const FieldValuesResultSchema = Schema.Struct({
  nb_urls: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  value: Schema.String.annotate({ description: '', readOnly: false }),
})

export type FieldValuesResult = Schema.Schema.Type<typeof FieldValuesResultSchema>

export const FieldValuesSchema = Schema.Struct({
  count: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  results: Schema.Array(FieldValuesResultSchema).annotate({ description: '', readOnly: false }),
})

export type FieldValues = Schema.Schema.Type<typeof FieldValuesSchema>

export const LinksPercentilesItemSchema = Schema.Struct({
  avg: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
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
    .annotate({ description: '', readOnly: false }),
  max: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  metric_total: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  min: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  url_total: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
})

export type LinksPercentilesItem = Schema.Schema.Type<typeof LinksPercentilesItemSchema>

export const LinksPercentilesSchema = Schema.Struct({
  domain: Schema.String.annotate({ description: '', readOnly: false }),
  percentiles: Schema.Array(LinksPercentilesItemSchema).annotate({
    description: '',
    readOnly: false,
  }),
})

export type LinksPercentiles = Schema.Schema.Type<typeof LinksPercentilesSchema>

export const LinksTopDomainsSamplesSchema = Schema.Struct({
  sources: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  unique_links: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  url: Schema.String.annotate({ description: '', readOnly: false }),
})

export type LinksTopDomainsSamples = Schema.Schema.Type<typeof LinksTopDomainsSamplesSchema>

export const LinksTopDomainsSchema = Schema.Struct({
  domain: Schema.String.annotate({ description: '', readOnly: false }),
  follow_links: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  follow_samples: Schema.Array(LinksTopDomainsSamplesSchema).annotate({
    description: '',
    readOnly: false,
  }),
  nofollow_links: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  nofollow_samples: Schema.Array(LinksTopDomainsSamplesSchema).annotate({
    description: '',
    readOnly: false,
  }),
  unique_follow_links: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  unique_nofollow_links: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
})

export type LinksTopDomains = Schema.Schema.Type<typeof LinksTopDomainsSchema>

export const PageRankLostSchema = Schema.Struct({
  external: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: '', readOnly: false }),
  non_crawled: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: '', readOnly: false }),
  robots_txt: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: '', readOnly: false }),
})

export type PageRankLost = Schema.Schema.Type<typeof PageRankLostSchema>

export const ProjectSettingsSerializerSchema = Schema.Struct({
  allowed_domains: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  blacklisted_domains: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  compare_crawl: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: false })),
  crawl_gzip: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: false })),
  extra_headers: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  google_analytics_account_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Keep email in case user delete his social auth connection',
      readOnly: false,
    }),
  ),
  google_analytics_nb_days: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(90n),
      )
      .annotate({ description: '', readOnly: false }),
  ),
  google_analytics_site_id: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(-2147483648n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      )
      .annotate({ description: '', readOnly: false }),
  ),
  google_social_auth_id: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(-2147483648n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      )
      .annotate({ description: '', readOnly: false }),
  ),
  has_robots_txt: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  header_settings: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  max_depth: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      )
      .annotate({ description: '', readOnly: false }),
  ),
  max_nb_pages: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(2147483647n),
    )
    .annotate({ description: '', readOnly: false }),
  max_pages_per_sec: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      )
      .annotate({ description: '', readOnly: false }),
  ),
  respect_nofollow: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', readOnly: false }),
  ),
  sitemaps: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  start_urls: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  user_agent: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
})

export type ProjectSettingsSerializer = Schema.Schema.Type<typeof ProjectSettingsSerializerSchema>

export const ProjectSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean.annotate({ description: '', readOnly: false })),
  current_settings: ProjectSettingsSerializerSchema,
  date_created: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  name: Schema.String.annotate({ description: '', readOnly: false }),
  slug: Schema.String.annotate({ description: '', readOnly: false }),
  user: UserSchema,
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectSavedFilterSchema = Schema.Struct({
  filters: Schema.Struct({}).annotate({ description: '', readOnly: false }),
  identifier: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
  name: Schema.String.annotate({ description: '', readOnly: false }),
})

export type ProjectSavedFilter = Schema.Schema.Type<typeof ProjectSavedFilterSchema>

export const RewritingRuleSerializerSchema = Schema.Struct({
  ignore_case: Schema.Boolean.annotate({ description: '', readOnly: false }),
  regex: Schema.String.annotate({ description: '', readOnly: false }),
  replace: Schema.String.annotate({ description: '', readOnly: false }),
})

export type RewritingRuleSerializer = Schema.Schema.Type<typeof RewritingRuleSerializerSchema>

export const SitemapsReportSitemapErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: '', readOnly: false }),
  type: Schema.String.annotate({ description: '', readOnly: false }),
})

export type SitemapsReportSitemapError = Schema.Schema.Type<typeof SitemapsReportSitemapErrorSchema>

export const SitemapsReportSitemapSchema = Schema.Struct({
  error: Schema.optionalKey(SitemapsReportSitemapErrorSchema),
  file_type: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: false })),
  invalid_urls: Schema.optionalKey(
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
      .annotate({ description: '', readOnly: false }),
  ),
  sitemap_indexes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
  ),
  url: Schema.String.annotate({ description: '', readOnly: false }),
  valid_urls: Schema.optionalKey(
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
      .annotate({ description: '', readOnly: false }),
  ),
})

export type SitemapsReportSitemap = Schema.Schema.Type<typeof SitemapsReportSitemapSchema>

export const SitemapsReportOnlySchema = Schema.Struct({
  in_configuration: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  out_of_configuration: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
})

export type SitemapsReportOnly = Schema.Schema.Type<typeof SitemapsReportOnlySchema>

export const SitemapsReportSchema = Schema.Struct({
  count: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
  errors: Schema.Array(SitemapsReportSitemapSchema).annotate({ description: '', readOnly: false }),
  sitemap_indexes: Schema.Array(SitemapsReportSitemapSchema).annotate({
    description: '',
    readOnly: false,
  }),
  sitemap_only: SitemapsReportOnlySchema,
  sitemaps: Schema.Array(SitemapsReportSitemapSchema).annotate({
    description: '',
    readOnly: false,
  }),
})

export type SitemapsReport = Schema.Schema.Type<typeof SitemapsReportSchema>

export const URLRewritingRulesSerializerSchema = Schema.Struct({
  rules: Schema.Array(RewritingRuleSerializerSchema).annotate({ description: '', readOnly: false }),
  urls: Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
})

export type URLRewritingRulesSerializer = Schema.Schema.Type<
  typeof URLRewritingRulesSerializerSchema
>

export const UrlDetailSchema = Schema.Struct({})

export type UrlDetail = Schema.Schema.Type<typeof UrlDetailSchema>

export const UrlsAggSchema = Schema.Struct({
  aggs: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: '', readOnly: false }),
  ),
  count: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
})

export type UrlsAgg = Schema.Schema.Type<typeof UrlsAggSchema>

export const UrlsErrorAggSchema = Schema.Struct({
  error_code: Schema.String.annotate({ description: '', readOnly: false }),
  message: Schema.String.annotate({ description: '', readOnly: false }),
})

export type UrlsErrorAgg = Schema.Schema.Type<typeof UrlsErrorAggSchema>

export const UrlsAggsSchema = Schema.Struct({
  data: Schema.optionalKey(UrlsAggSchema),
  error: Schema.optionalKey(UrlsErrorAggSchema),
  status: Schema.Union([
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
    .annotate({ description: '', readOnly: false }),
})

export type UrlsAggs = Schema.Schema.Type<typeof UrlsAggsSchema>

export const UrlsAggsQuerySchema = Schema.Struct({
  aggs: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: '', readOnly: false }),
  ),
  filters: Schema.optionalKey(Schema.Struct({}).annotate({ description: '', readOnly: false })),
})

export type UrlsAggsQuery = Schema.Schema.Type<typeof UrlsAggsQuerySchema>

export const UrlsAggsQueriesSchema = Schema.Array(UrlsAggsQuerySchema)

export type UrlsAggsQueries = Schema.Schema.Type<typeof UrlsAggsQueriesSchema>

export const StringSchema = Schema.Struct({})

export type String = Schema.Schema.Type<typeof StringSchema>

export const DjangoRestTokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const UrlsAggsQueriesRequestBody = {
  content: { 'application/json': { schema: UrlsAggsQueriesSchema } },
}
export const UrlsQueryRequestBody = { content: { 'application/json': { schema: UrlsQuerySchema } } }

export const getAnalysesUsernameProjectSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
  ),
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
      size: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      results: Schema.optionalKey(
        Schema.Array(AnalysisSchema).annotate({ description: '', readOnly: true }),
      ),
      size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
    }),
  ),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalysisDetailSchema),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(CrawlStatisticsSchema),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      frequency: Schema.Literals(['1mn', '5mn', '60mn']),
    }),
  ),
  response: Schema.toStandardSchemaV1(CrawlStatisticsTimeSchema),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
        list_type: Schema.Literals(['crawled', 'errors']),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Array(Schema.Unknown.annotate({ description: 'Successful operation' })),
    ),
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
        medium: Schema.Literals(['organic', 'social']),
        source: Schema.Literals([
          'all',
          'aol',
          'ask',
          'baidu',
          'bing',
          'facebook',
          'google',
          'google+',
          'linkedin',
          'naver',
          'pinterest',
          'reddit',
          'tumblr',
          'twitter',
          'yahoo',
          'yandex',
        ]),
      }),
    ),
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
        size: Schema.optionalKey(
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
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        page: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        results: Schema.optionalKey(
          Schema.Array(CrawlOrphanURLsSchema).annotate({ description: '', readOnly: true }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
      }),
    ),
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(LinksPercentilesSchema),
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PageRankLostSchema),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(SitemapsReportSchema),
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
      }),
    ),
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
        size: Schema.optionalKey(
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
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        page: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        results: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: '', readOnly: true }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
      }),
    ),
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
      }),
    ),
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
        size: Schema.optionalKey(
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
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        page: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        results: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: '', readOnly: true }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
      }),
    ),
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
      }),
    ),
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
        size: Schema.optionalKey(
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
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        page: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        results: Schema.optionalKey(
          Schema.Array(LinksTopDomainsSchema).annotate({ description: '', readOnly: true }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
      }),
    ),
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
      }),
    ),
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
        size: Schema.optionalKey(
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
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        page: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
        previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
        results: Schema.optionalKey(
          Schema.Array(LinksTopDomainsSchema).annotate({ description: '', readOnly: true }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
        ),
      }),
    ),
  })

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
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
          .check(Schema.isInt32()),
      ),
      size: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(UrlsQuerySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      results: Schema.optionalKey(
        Schema.Array(UrlDetailSchema).annotate({ description: '', readOnly: true }),
      ),
      size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
    }),
  ),
})

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UrlsAggsQueriesSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Unknown.annotate({ description: 'Successful operation' })),
  ),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CrawlDatamodelSchema),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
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
      size: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      results: Schema.optionalKey(
        Schema.Array(CsvExportStatusSchema).annotate({ description: '', readOnly: true }),
      ),
      size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
    }),
  ),
})

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UrlsQuerySchema),
  response: Schema.toStandardSchemaV1(CsvExportStatusSchema),
})

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
        url_export_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(CsvExportStatusSchema),
  },
)

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String,
        project_slug: Schema.String,
        analysis_slug: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        area: Schema.Literals(['current', 'new']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('current')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(UrlsAggsQuerySchema),
    response: Schema.toStandardSchemaV1(UrlsAggsQuerySchema),
  },
)

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      analysis_slug: Schema.String,
      url: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UrlDetailSchema),
})

export const getProjectsUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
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
      size: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      results: Schema.optionalKey(
        Schema.Array(ProjectSchema).annotate({ description: '', readOnly: true }),
      ),
      size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
    }),
  ),
})

export const postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(URLRewritingRulesSerializerSchema),
  })

export const getProjectsUsernameProjectSlugFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
  ),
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
      size: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
      previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
      results: Schema.optionalKey(
        Schema.Array(ProjectSavedFilterSchema).annotate({ description: '', readOnly: true }),
      ),
      size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
      ),
    }),
  ),
})

export const getProjectsUsernameProjectSlugFiltersIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project_slug: Schema.String,
      identifier: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSavedFilterSchema),
})

export const postProjectsUsernameProjectSlugUrlsAggsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      area: Schema.Literals(['current', 'disappeared', 'new']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
      last_analysis_slug: Schema.optionalKey(Schema.String),
      nb_analyses: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  json: Schema.toStandardSchemaV1(UrlsAggsQueriesSchema),
  response: Schema.toStandardSchemaV1(DefaultSchema),
})
