import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AreaSchema = z.object({
  Description: z.string(),
  Id: z.string().exactOptional(),
  Name: z.string(),
  XLatitude: z
    .string()
    .regex(
      /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
    ),
  XLongitude: z
    .string()
    .regex(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
  YLatitude: z
    .string()
    .regex(
      /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
    ),
  YLongitude: z
    .string()
    .regex(/^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/),
})

export type Area = z.infer<typeof AreaSchema>

export const AreaResponseSchema = z.object({
  areas: z.array(AreaSchema).exactOptional(),
  row_count: z.int32().exactOptional(),
})

export type AreaResponse = z.infer<typeof AreaResponseSchema>

export const QualitiesSchema = z.object({
  Date: z.iso.datetime({ offset: true }).exactOptional(),
  Quality: z.int32().exactOptional(),
})

export type Qualities = z.infer<typeof QualitiesSchema>

export const DailyQualityResponseSchema = z.object({
  Qualities: z.array(QualitiesSchema).exactOptional(),
  row_count: z.int32().exactOptional(),
})

export type DailyQualityResponse = z.infer<typeof DailyQualityResponseSchema>

export const ObjectSchema = z.object({})

export type Object = z.infer<typeof ObjectSchema>

export const OverallQualityResponseSchema = z.object({
  data_quality: z.int32().exactOptional(),
  end_date: z.string().exactOptional(),
  row_count: z.int32().exactOptional(),
  sites: z.string().exactOptional(),
  start_date: z.string().exactOptional(),
})

export type OverallQualityResponse = z.infer<typeof OverallQualityResponseSchema>

export const SiteResultSchema = z.object({
  Description: z.string().exactOptional(),
  Id: z.string().exactOptional(),
  Latitude: z.number().exactOptional(),
  Longitude: z.number().exactOptional(),
  Name: z.string().exactOptional(),
  Status: z.string().exactOptional(),
})

export type SiteResult = z.infer<typeof SiteResultSchema>

export const SiteResponseSchema = z.object({
  row_count: z.int32().exactOptional(),
  sites: z.array(SiteResultSchema).exactOptional(),
})

export type SiteResponse = z.infer<typeof SiteResponseSchema>

export const SiteTypeSchema = z.object({
  Description: z.string().exactOptional(),
  Id: z.string().exactOptional(),
})

export type SiteType = z.infer<typeof SiteTypeSchema>

export const SitesSchema = z.object({
  Active: z.array(z.boolean()).exactOptional(),
  Description: z.array(z.string()).exactOptional(),
  Id: z.array(z.string()).exactOptional(),
  Lattitude: z.array(z.number()).exactOptional(),
  Longitude: z.array(z.number()).exactOptional(),
  SiteId: z.array(z.string()).exactOptional(),
})

export type Sites = z.infer<typeof SitesSchema>

export const SiteTypeLayerSchema = z.object({ Sites: z.array(SitesSchema).exactOptional() })

export type SiteTypeLayer = z.infer<typeof SiteTypeLayerSchema>

export const SiteTypeResponseSchema = z.object({
  row_count: z.int32().exactOptional(),
  sitetypes: z.array(SiteTypeSchema).exactOptional(),
})

export type SiteTypeResponse = z.infer<typeof SiteTypeResponseSchema>

export const getVVersionAreasHandler = defineHandler({
  param: z.object({ version: z.string() }),
  response: AreaResponseSchema,
})

export const getVVersionAreasAreaIdsHandler = defineHandler({
  param: z.object({ area_Ids: z.string(), version: z.string() }),
  response: AreaResponseSchema,
})

export const getVVersionQualityDailyHandler = defineHandler({
  param: z.object({ version: z.string() }),
  query: z.object({ siteId: z.string(), start_date: z.string(), end_date: z.string() }),
  response: DailyQualityResponseSchema,
})

export const getVVersionQualityOverallHandler = defineHandler({
  param: z.object({ version: z.string() }),
  query: z.object({ sites: z.string(), start_date: z.string(), end_date: z.string() }),
  response: OverallQualityResponseSchema,
})

export const getVVersionReportsReportTypeHandler = defineHandler({
  param: z.object({ report_type: z.string(), version: z.string() }),
  query: z.object({
    sites: z.string(),
    start_date: z.string(),
    end_date: z.string(),
    page: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    page_size: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    reportSubTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ObjectSchema,
})

export const getVVersionReportsStartDateToEndDateReportTypeHandler = defineHandler({
  param: z.object({
    report_type: z.string(),
    start_date: z.string(),
    end_date: z.string(),
    version: z.string(),
  }),
  query: z.object({
    sites: z.string(),
    page: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    page_size: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    reportSubTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ObjectSchema,
})

export const getVVersionSitesHandler = defineHandler({
  param: z.object({ version: z.string() }),
  response: SiteResponseSchema,
})

export const getVVersionSitesSiteIdsHandler = defineHandler({
  param: z.object({ site_Ids: z.string(), version: z.string() }),
  response: SiteResponseSchema,
})

export const getVVersionSitetypesHandler = defineHandler({
  param: z.object({ version: z.string() }),
  response: SiteTypeResponseSchema,
})

export const getVVersionSitetypesSiteTypeIdSitesHandler = defineHandler({
  param: z.object({
    siteType_Id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    version: z.string(),
  }),
  response: SiteTypeLayerSchema,
})
