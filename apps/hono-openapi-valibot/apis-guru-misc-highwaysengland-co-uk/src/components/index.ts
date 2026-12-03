import * as v from 'valibot'

export const AreaSchema = v.pipe(
  v.object({
    Description: v.string(),
    Id: v.optional(v.string()),
    Name: v.string(),
    XLatitude: v.pipe(
      v.string(),
      v.regex(
        /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
      ),
    ),
    XLongitude: v.pipe(
      v.string(),
      v.regex(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
    ),
    YLatitude: v.pipe(
      v.string(),
      v.regex(
        /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
      ),
    ),
    YLongitude: v.pipe(
      v.string(),
      v.regex(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
    ),
  }),
  v.metadata({ ref: 'Area' }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const AreaResponseSchema = v.pipe(
  v.partial(
    v.object({
      areas: v.array(AreaSchema),
      row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AreaResponse' }),
)

export type AreaResponse = v.InferOutput<typeof AreaResponseSchema>

export const QualitiesSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Quality: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Qualities' }),
)

export type Qualities = v.InferOutput<typeof QualitiesSchema>

export const DailyQualityResponseSchema = v.pipe(
  v.partial(
    v.object({
      Qualities: v.array(QualitiesSchema),
      row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DailyQualityResponse' }),
)

export type DailyQualityResponse = v.InferOutput<typeof DailyQualityResponseSchema>

export const ObjectSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'Object' }))

export type Object = v.InferOutput<typeof ObjectSchema>

export const OverallQualityResponseSchema = v.pipe(
  v.partial(
    v.object({
      data_quality: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      end_date: v.string(),
      row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sites: v.string(),
      start_date: v.string(),
    }),
  ),
  v.metadata({ ref: 'OverallQualityResponse' }),
)

export type OverallQualityResponse = v.InferOutput<typeof OverallQualityResponseSchema>

export const SiteResultSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.string(),
      Id: v.string(),
      Latitude: v.number(),
      Longitude: v.number(),
      Name: v.string(),
      Status: v.string(),
    }),
  ),
  v.metadata({ ref: 'SiteResult' }),
)

export type SiteResult = v.InferOutput<typeof SiteResultSchema>

export const SiteResponseSchema = v.pipe(
  v.partial(
    v.object({
      row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sites: v.array(SiteResultSchema),
    }),
  ),
  v.metadata({ ref: 'SiteResponse' }),
)

export type SiteResponse = v.InferOutput<typeof SiteResponseSchema>

export const SiteTypeSchema = v.pipe(
  v.partial(v.object({ Description: v.string(), Id: v.string() })),
  v.metadata({ ref: 'SiteType' }),
)

export type SiteType = v.InferOutput<typeof SiteTypeSchema>

export const SitesSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.array(v.boolean()),
      Description: v.array(v.string()),
      Id: v.array(v.string()),
      Lattitude: v.array(v.number()),
      Longitude: v.array(v.number()),
      SiteId: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'Sites' }),
)

export type Sites = v.InferOutput<typeof SitesSchema>

export const SiteTypeLayerSchema = v.pipe(
  v.partial(v.object({ Sites: v.array(SitesSchema) })),
  v.metadata({ ref: 'SiteTypeLayer' }),
)

export type SiteTypeLayer = v.InferOutput<typeof SiteTypeLayerSchema>

export const SiteTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sitetypes: v.array(SiteTypeSchema),
    }),
  ),
  v.metadata({ ref: 'SiteTypeResponse' }),
)

export type SiteTypeResponse = v.InferOutput<typeof SiteTypeResponseSchema>
