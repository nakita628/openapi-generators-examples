import { t } from 'elysia'

export const AreaSchema = t.Object({
  Description: t.String(),
  Id: t.Optional(t.String()),
  Name: t.String(),
  XLatitude: t.String({
    pattern:
      '^(\\+|-)?(?:180(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\\.[0-9]{1,15})?))$',
  }),
  XLongitude: t.String({
    pattern: '^(\\+|-)?(?:90(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\\.[0-9]{1,15})?))$',
  }),
  YLatitude: t.String({
    pattern:
      '^(\\+|-)?(?:180(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\\.[0-9]{1,15})?))$',
  }),
  YLongitude: t.String({
    pattern: '^(\\+|-)?(?:90(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\\.[0-9]{1,15})?))$',
  }),
})

export const AreaResponseSchema = t.Object({
  areas: t.Optional(t.Array(AreaSchema)),
  row_count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const QualitiesSchema = t.Object({
  Date: t.Optional(t.Date()),
  Quality: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DailyQualityResponseSchema = t.Object({
  Qualities: t.Optional(t.Array(QualitiesSchema)),
  row_count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ObjectSchema = t.Object({})

export const OverallQualityResponseSchema = t.Object({
  data_quality: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  end_date: t.Optional(t.String()),
  row_count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sites: t.Optional(t.String()),
  start_date: t.Optional(t.String()),
})

export const SiteResultSchema = t.Object({
  Description: t.Optional(t.String()),
  Id: t.Optional(t.String()),
  Latitude: t.Optional(t.Number({ format: 'double' })),
  Longitude: t.Optional(t.Number({ format: 'double' })),
  Name: t.Optional(t.String()),
  Status: t.Optional(t.String()),
})

export const SiteResponseSchema = t.Object({
  row_count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sites: t.Optional(t.Array(SiteResultSchema)),
})

export const SiteTypeSchema = t.Object({
  Description: t.Optional(t.String()),
  Id: t.Optional(t.String()),
})

export const SitesSchema = t.Object({
  Active: t.Optional(t.Array(t.Boolean())),
  Description: t.Optional(t.Array(t.String())),
  Id: t.Optional(t.Array(t.String())),
  Lattitude: t.Optional(t.Array(t.Number({ format: 'double' }))),
  Longitude: t.Optional(t.Array(t.Number({ format: 'double' }))),
  SiteId: t.Optional(t.Array(t.String())),
})

export const SiteTypeLayerSchema = t.Object({ Sites: t.Optional(t.Array(SitesSchema)) })

export const SiteTypeResponseSchema = t.Object({
  row_count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sitetypes: t.Optional(t.Array(SiteTypeSchema)),
})
