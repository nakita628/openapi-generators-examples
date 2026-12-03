import { Type, type Static } from 'typebox'

export const AreaSchema = Type.Object(
  {
    Description: Type.String(),
    Id: Type.Optional(Type.String()),
    Name: Type.String(),
    XLatitude: Type.String({
      pattern:
        '^(\\+|-)?(?:180(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\\.[0-9]{1,15})?))$',
    }),
    XLongitude: Type.String({
      pattern: '^(\\+|-)?(?:90(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\\.[0-9]{1,15})?))$',
    }),
    YLatitude: Type.String({
      pattern:
        '^(\\+|-)?(?:180(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\\.[0-9]{1,15})?))$',
    }),
    YLongitude: Type.String({
      pattern: '^(\\+|-)?(?:90(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\\.[0-9]{1,15})?))$',
    }),
  },
  { ref: 'Area' },
)

export type Area = Static<typeof AreaSchema>

export const AreaResponseSchema = Type.Object(
  { areas: Type.Optional(Type.Array(AreaSchema)), row_count: Type.Optional(Type.Integer()) },
  { ref: 'AreaResponse' },
)

export type AreaResponse = Static<typeof AreaResponseSchema>

export const QualitiesSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ format: 'date-time' })),
    Quality: Type.Optional(Type.Integer()),
  },
  { ref: 'Qualities' },
)

export type Qualities = Static<typeof QualitiesSchema>

export const DailyQualityResponseSchema = Type.Object(
  {
    Qualities: Type.Optional(Type.Array(QualitiesSchema)),
    row_count: Type.Optional(Type.Integer()),
  },
  { ref: 'DailyQualityResponse' },
)

export type DailyQualityResponse = Static<typeof DailyQualityResponseSchema>

export const ObjectSchema = Type.Object({}, { ref: 'Object' })

export type Object = Static<typeof ObjectSchema>

export const OverallQualityResponseSchema = Type.Object(
  {
    data_quality: Type.Optional(Type.Integer()),
    end_date: Type.Optional(Type.String()),
    row_count: Type.Optional(Type.Integer()),
    sites: Type.Optional(Type.String()),
    start_date: Type.Optional(Type.String()),
  },
  { ref: 'OverallQualityResponse' },
)

export type OverallQualityResponse = Static<typeof OverallQualityResponseSchema>

export const SiteResultSchema = Type.Object(
  {
    Description: Type.Optional(Type.String()),
    Id: Type.Optional(Type.String()),
    Latitude: Type.Optional(Type.Number()),
    Longitude: Type.Optional(Type.Number()),
    Name: Type.Optional(Type.String()),
    Status: Type.Optional(Type.String()),
  },
  { ref: 'SiteResult' },
)

export type SiteResult = Static<typeof SiteResultSchema>

export const SiteResponseSchema = Type.Object(
  { row_count: Type.Optional(Type.Integer()), sites: Type.Optional(Type.Array(SiteResultSchema)) },
  { ref: 'SiteResponse' },
)

export type SiteResponse = Static<typeof SiteResponseSchema>

export const SiteTypeSchema = Type.Object(
  { Description: Type.Optional(Type.String()), Id: Type.Optional(Type.String()) },
  { ref: 'SiteType' },
)

export type SiteType = Static<typeof SiteTypeSchema>

export const SitesSchema = Type.Object(
  {
    Active: Type.Optional(Type.Array(Type.Boolean())),
    Description: Type.Optional(Type.Array(Type.String())),
    Id: Type.Optional(Type.Array(Type.String())),
    Lattitude: Type.Optional(Type.Array(Type.Number())),
    Longitude: Type.Optional(Type.Array(Type.Number())),
    SiteId: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Sites' },
)

export type Sites = Static<typeof SitesSchema>

export const SiteTypeLayerSchema = Type.Object(
  { Sites: Type.Optional(Type.Array(SitesSchema)) },
  { ref: 'SiteTypeLayer' },
)

export type SiteTypeLayer = Static<typeof SiteTypeLayerSchema>

export const SiteTypeResponseSchema = Type.Object(
  {
    row_count: Type.Optional(Type.Integer()),
    sitetypes: Type.Optional(Type.Array(SiteTypeSchema)),
  },
  { ref: 'SiteTypeResponse' },
)

export type SiteTypeResponse = Static<typeof SiteTypeResponseSchema>
