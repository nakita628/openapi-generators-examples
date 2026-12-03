import { Effect, Schema } from 'effect'

export const APIKeyInfoSchema = Schema.Struct({
  customer_email: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  customer_name: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  expires: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  item_id: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  item_name: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  license: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  license_limit: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  price_id: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  success: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
}).annotate({ identifier: 'API_Key_Info' })

export type APIKeyInfo = Schema.Schema.Type<typeof APIKeyInfoSchema>

export const MXRecordsSchema = Schema.Struct({
  exchange: Schema.optionalKey(Schema.String.annotate({ description: 'MX domain' })),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'MX_records' })

export type MXRecords = Schema.Schema.Type<typeof MXRecordsSchema>

export const DomainsSchema = Schema.Struct({
  A: Schema.optionalKey(Schema.Array(Schema.String.annotate({ description: 'A record' }))),
  CNAME: Schema.optionalKey(Schema.Array(Schema.String.annotate({ description: 'CNAME record' }))),
  MX: Schema.optionalKey(Schema.Array(MXRecordsSchema)),
  NS: Schema.optionalKey(Schema.Array(Schema.String.annotate({ description: 'NS record' }))),
  TXT: Schema.optionalKey(Schema.Array(Schema.String.annotate({ description: 'TXT record' }))),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'Hosting Country' })),
  create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Domain creation date' }),
  ),
  domain: Schema.optionalKey(Schema.String.annotate({ description: 'Domain name' })),
  isDead: Schema.optionalKey(Schema.String.annotate({ description: 'If Domain is Dead' })),
  update_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Domain last update date' }),
  ),
}).annotate({ identifier: 'Domains' })

export type Domains = Schema.Schema.Type<typeof DomainsSchema>

export const ResponseParametersSchema = Schema.Struct({
  next_page: Schema.optionalKey(Schema.String.annotate({ description: 'Next page id' })),
  time: Schema.String.annotate({ description: 'Time took' }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total days reported' }),
  ),
}).annotate({ identifier: 'Response_Parameters' })

export type ResponseParameters = Schema.Schema.Type<typeof ResponseParametersSchema>

export const SearchResultsSchema = (() => {
  const M0 = ResponseParametersSchema
  const M1 = Schema.Struct({ domains: Schema.optionalKey(Schema.Array(DomainsSchema)) })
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
})().annotate({ identifier: 'Search_Results' })

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const UpdateModelSchema = Schema.Struct({
  added: Schema.optionalKey(Schema.String.annotate({ description: 'Updates added list' })),
  added_download: Schema.optionalKey(
    Schema.String.annotate({ description: 'Download link for added' }),
  ),
  date: Schema.optionalKey(Schema.String.annotate({ description: 'Update date' })),
  deleted: Schema.optionalKey(Schema.String.annotate({ description: 'Updates deleted list' })),
  deleted_download: Schema.optionalKey(
    Schema.String.annotate({ description: 'Download link for deleted' }),
  ),
}).annotate({ identifier: 'Update_model' })

export type UpdateModel = Schema.Schema.Type<typeof UpdateModelSchema>

export const ZoneInfoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Sub TLDs included' })),
  ),
  in_bundles: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Sub TLDs included' })),
  ),
  includes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Sub TLDs included' })),
  ),
  type: Schema.String.annotate({ description: 'TLD type' }),
  zone: Schema.String.annotate({ description: 'TLD name' }),
}).annotate({ identifier: 'Zone_info' })

export type ZoneInfo = Schema.Schema.Type<typeof ZoneInfoSchema>

export const ZoneStatisticsSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Report Date' }),
  dec: Schema.Number.check(Schema.isInt()).annotate({ description: 'Increase' }),
  inc: Schema.Number.check(Schema.isInt()).annotate({ description: 'Decrease' }),
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of records' }),
  zone: Schema.String.annotate({ description: 'TLD name' }),
}).annotate({ identifier: 'Zone_statistics' })

export type ZoneStatistics = Schema.Schema.Type<typeof ZoneStatisticsSchema>

export const ZoneStatsSchema = (() => {
  const M0 = ResponseParametersSchema
  const M1 = Schema.Struct({ statistics: Schema.optionalKey(Schema.Array(ZoneStatisticsSchema)) })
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
})().annotate({ identifier: 'Zone_stats' })

export type ZoneStats = Schema.Schema.Type<typeof ZoneStatsSchema>

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }
