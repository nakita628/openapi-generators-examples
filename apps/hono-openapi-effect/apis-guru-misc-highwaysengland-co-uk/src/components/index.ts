import { Schema } from 'effect'

export const AreaSchema = Schema.Struct({
  Description: Schema.String,
  Id: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  XLatitude: Schema.String.check(
    Schema.isPattern(
      /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
    ),
  ),
  XLongitude: Schema.String.check(
    Schema.isPattern(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
  ),
  YLatitude: Schema.String.check(
    Schema.isPattern(
      /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
    ),
  ),
  YLongitude: Schema.String.check(
    Schema.isPattern(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
  ),
}).annotate({ identifier: 'Area' })

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const AreaResponseSchema = Schema.Struct({
  areas: Schema.optionalKey(Schema.Array(AreaSchema)),
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'AreaResponse' })

export type AreaResponse = Schema.Schema.Type<typeof AreaResponseSchema>

export const QualitiesSchema = Schema.Struct({
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Qualities' })

export type Qualities = Schema.Schema.Type<typeof QualitiesSchema>

export const DailyQualityResponseSchema = Schema.Struct({
  Qualities: Schema.optionalKey(Schema.Array(QualitiesSchema)),
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DailyQualityResponse' })

export type DailyQualityResponse = Schema.Schema.Type<typeof DailyQualityResponseSchema>

export const ObjectSchema = Schema.Struct({}).annotate({ identifier: 'Object' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const OverallQualityResponseSchema = Schema.Struct({
  data_quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  end_date: Schema.optionalKey(Schema.String),
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sites: Schema.optionalKey(Schema.String),
  start_date: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OverallQualityResponse' })

export type OverallQualityResponse = Schema.Schema.Type<typeof OverallQualityResponseSchema>

export const SiteResultSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Latitude: Schema.optionalKey(Schema.Number),
  Longitude: Schema.optionalKey(Schema.Number),
  Name: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SiteResult' })

export type SiteResult = Schema.Schema.Type<typeof SiteResultSchema>

export const SiteResponseSchema = Schema.Struct({
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sites: Schema.optionalKey(Schema.Array(SiteResultSchema)),
}).annotate({ identifier: 'SiteResponse' })

export type SiteResponse = Schema.Schema.Type<typeof SiteResponseSchema>

export const SiteTypeSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SiteType' })

export type SiteType = Schema.Schema.Type<typeof SiteTypeSchema>

export const SitesSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Array(Schema.Boolean)),
  Description: Schema.optionalKey(Schema.Array(Schema.String)),
  Id: Schema.optionalKey(Schema.Array(Schema.String)),
  Lattitude: Schema.optionalKey(Schema.Array(Schema.Number)),
  Longitude: Schema.optionalKey(Schema.Array(Schema.Number)),
  SiteId: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'Sites' })

export type Sites = Schema.Schema.Type<typeof SitesSchema>

export const SiteTypeLayerSchema = Schema.Struct({
  Sites: Schema.optionalKey(Schema.Array(SitesSchema)),
}).annotate({ identifier: 'SiteTypeLayer' })

export type SiteTypeLayer = Schema.Schema.Type<typeof SiteTypeLayerSchema>

export const SiteTypeResponseSchema = Schema.Struct({
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sitetypes: Schema.optionalKey(Schema.Array(SiteTypeSchema)),
}).annotate({ identifier: 'SiteTypeResponse' })

export type SiteTypeResponse = Schema.Schema.Type<typeof SiteTypeResponseSchema>
