import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AreaSchema = type({
  Description: 'string',
  'Id?': 'string',
  Name: 'string',
  XLatitude: type('string').and(
    /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
  XLongitude: type('string').and(
    /^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
  YLatitude: type('string').and(
    /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
  YLongitude: type('string').and(
    /^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
}).configure({ ref: 'Area' })

export type Area = typeof AreaSchema.infer

export const AreaResponseSchema = type({
  'areas?': type(AreaSchema).array(),
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'AreaResponse' })

export type AreaResponse = typeof AreaResponseSchema.infer

export const QualitiesSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Qualities' })

export type Qualities = typeof QualitiesSchema.infer

export const DailyQualityResponseSchema = type({
  'Qualities?': type(QualitiesSchema).array(),
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'DailyQualityResponse' })

export type DailyQualityResponse = typeof DailyQualityResponseSchema.infer

export const ObjectSchema = type({}).configure({ ref: 'Object' })

export type Object = typeof ObjectSchema.infer

export const OverallQualityResponseSchema = type({
  'data_quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'end_date?': 'string',
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sites?': 'string',
  'start_date?': 'string',
}).configure({ ref: 'OverallQualityResponse' })

export type OverallQualityResponse = typeof OverallQualityResponseSchema.infer

export const SiteResultSchema = type({
  'Description?': 'string',
  'Id?': 'string',
  'Latitude?': 'number',
  'Longitude?': 'number',
  'Name?': 'string',
  'Status?': 'string',
}).configure({ ref: 'SiteResult' })

export type SiteResult = typeof SiteResultSchema.infer

export const SiteResponseSchema = type({
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sites?': type(SiteResultSchema).array(),
}).configure({ ref: 'SiteResponse' })

export type SiteResponse = typeof SiteResponseSchema.infer

export const SiteTypeSchema = type({ 'Description?': 'string', 'Id?': 'string' }).configure({
  ref: 'SiteType',
})

export type SiteType = typeof SiteTypeSchema.infer

export const SitesSchema = type({
  'Active?': 'boolean[]',
  'Description?': 'string[]',
  'Id?': 'string[]',
  'Lattitude?': 'number[]',
  'Longitude?': 'number[]',
  'SiteId?': 'string[]',
}).configure({ ref: 'Sites' })

export type Sites = typeof SitesSchema.infer

export const SiteTypeLayerSchema = type({ 'Sites?': type(SitesSchema).array() }).configure({
  ref: 'SiteTypeLayer',
})

export type SiteTypeLayer = typeof SiteTypeLayerSchema.infer

export const SiteTypeResponseSchema = type({
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sitetypes?': type(SiteTypeSchema).array(),
}).configure({ ref: 'SiteTypeResponse' })

export type SiteTypeResponse = typeof SiteTypeResponseSchema.infer
