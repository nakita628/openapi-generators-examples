import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AreaSchema = v.object({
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
})

export type Area = v.InferOutput<typeof AreaSchema>

export const AreaResponseSchema = v.partial(
  v.object({
    areas: v.array(AreaSchema),
    row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AreaResponse = v.InferOutput<typeof AreaResponseSchema>

export const QualitiesSchema = v.partial(
  v.object({
    Date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Quality: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Qualities = v.InferOutput<typeof QualitiesSchema>

export const DailyQualityResponseSchema = v.partial(
  v.object({
    Qualities: v.array(QualitiesSchema),
    row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DailyQualityResponse = v.InferOutput<typeof DailyQualityResponseSchema>

export const ObjectSchema = v.partial(v.object({}))

export type Object = v.InferOutput<typeof ObjectSchema>

export const OverallQualityResponseSchema = v.partial(
  v.object({
    data_quality: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    end_date: v.string(),
    row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sites: v.string(),
    start_date: v.string(),
  }),
)

export type OverallQualityResponse = v.InferOutput<typeof OverallQualityResponseSchema>

export const SiteResultSchema = v.partial(
  v.object({
    Description: v.string(),
    Id: v.string(),
    Latitude: v.number(),
    Longitude: v.number(),
    Name: v.string(),
    Status: v.string(),
  }),
)

export type SiteResult = v.InferOutput<typeof SiteResultSchema>

export const SiteResponseSchema = v.partial(
  v.object({
    row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sites: v.array(SiteResultSchema),
  }),
)

export type SiteResponse = v.InferOutput<typeof SiteResponseSchema>

export const SiteTypeSchema = v.partial(v.object({ Description: v.string(), Id: v.string() }))

export type SiteType = v.InferOutput<typeof SiteTypeSchema>

export const SitesSchema = v.partial(
  v.object({
    Active: v.array(v.boolean()),
    Description: v.array(v.string()),
    Id: v.array(v.string()),
    Lattitude: v.array(v.number()),
    Longitude: v.array(v.number()),
    SiteId: v.array(v.string()),
  }),
)

export type Sites = v.InferOutput<typeof SitesSchema>

export const SiteTypeLayerSchema = v.partial(v.object({ Sites: v.array(SitesSchema) }))

export type SiteTypeLayer = v.InferOutput<typeof SiteTypeLayerSchema>

export const SiteTypeResponseSchema = v.partial(
  v.object({
    row_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sitetypes: v.array(SiteTypeSchema),
  }),
)

export type SiteTypeResponse = v.InferOutput<typeof SiteTypeResponseSchema>

export const getVVersionAreasHandler = defineHandler({
  param: v.object({ version: v.string() }),
  response: AreaResponseSchema,
})

export const getVVersionAreasAreaIdsHandler = defineHandler({
  param: v.object({ area_Ids: v.string(), version: v.string() }),
  response: AreaResponseSchema,
})

export const getVVersionQualityDailyHandler = defineHandler({
  param: v.object({ version: v.string() }),
  query: v.object({ siteId: v.string(), start_date: v.string(), end_date: v.string() }),
  response: DailyQualityResponseSchema,
})

export const getVVersionQualityOverallHandler = defineHandler({
  param: v.object({ version: v.string() }),
  query: v.object({ sites: v.string(), start_date: v.string(), end_date: v.string() }),
  response: OverallQualityResponseSchema,
})

export const getVVersionReportsReportTypeHandler = defineHandler({
  param: v.object({ report_type: v.string(), version: v.string() }),
  query: v.object({
    sites: v.string(),
    start_date: v.string(),
    end_date: v.string(),
    page: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    page_size: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    reportSubTypeId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ObjectSchema,
})

export const getVVersionReportsStartDateToEndDateReportTypeHandler = defineHandler({
  param: v.object({
    report_type: v.string(),
    start_date: v.string(),
    end_date: v.string(),
    version: v.string(),
  }),
  query: v.object({
    sites: v.string(),
    page: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    page_size: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    reportSubTypeId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ObjectSchema,
})

export const getVVersionSitesHandler = defineHandler({
  param: v.object({ version: v.string() }),
  response: SiteResponseSchema,
})

export const getVVersionSitesSiteIdsHandler = defineHandler({
  param: v.object({ site_Ids: v.string(), version: v.string() }),
  response: SiteResponseSchema,
})

export const getVVersionSitetypesHandler = defineHandler({
  param: v.object({ version: v.string() }),
  response: SiteTypeResponseSchema,
})

export const getVVersionSitetypesSiteTypeIdSitesHandler = defineHandler({
  param: v.object({
    siteType_Id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    version: v.string(),
  }),
  response: SiteTypeLayerSchema,
})
