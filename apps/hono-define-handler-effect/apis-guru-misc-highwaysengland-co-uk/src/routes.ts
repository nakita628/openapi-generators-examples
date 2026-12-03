import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
})

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const AreaResponseSchema = Schema.Struct({
  areas: Schema.optionalKey(Schema.Array(AreaSchema)),
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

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
})

export type Qualities = Schema.Schema.Type<typeof QualitiesSchema>

export const DailyQualityResponseSchema = Schema.Struct({
  Qualities: Schema.optionalKey(Schema.Array(QualitiesSchema)),
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type DailyQualityResponse = Schema.Schema.Type<typeof DailyQualityResponseSchema>

export const ObjectSchema = Schema.Struct({})

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const OverallQualityResponseSchema = Schema.Struct({
  data_quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  end_date: Schema.optionalKey(Schema.String),
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sites: Schema.optionalKey(Schema.String),
  start_date: Schema.optionalKey(Schema.String),
})

export type OverallQualityResponse = Schema.Schema.Type<typeof OverallQualityResponseSchema>

export const SiteResultSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Latitude: Schema.optionalKey(Schema.Number),
  Longitude: Schema.optionalKey(Schema.Number),
  Name: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
})

export type SiteResult = Schema.Schema.Type<typeof SiteResultSchema>

export const SiteResponseSchema = Schema.Struct({
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sites: Schema.optionalKey(Schema.Array(SiteResultSchema)),
})

export type SiteResponse = Schema.Schema.Type<typeof SiteResponseSchema>

export const SiteTypeSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
})

export type SiteType = Schema.Schema.Type<typeof SiteTypeSchema>

export const SitesSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Array(Schema.Boolean)),
  Description: Schema.optionalKey(Schema.Array(Schema.String)),
  Id: Schema.optionalKey(Schema.Array(Schema.String)),
  Lattitude: Schema.optionalKey(Schema.Array(Schema.Number)),
  Longitude: Schema.optionalKey(Schema.Array(Schema.Number)),
  SiteId: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Sites = Schema.Schema.Type<typeof SitesSchema>

export const SiteTypeLayerSchema = Schema.Struct({
  Sites: Schema.optionalKey(Schema.Array(SitesSchema)),
})

export type SiteTypeLayer = Schema.Schema.Type<typeof SiteTypeLayerSchema>

export const SiteTypeResponseSchema = Schema.Struct({
  row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sitetypes: Schema.optionalKey(Schema.Array(SiteTypeSchema)),
})

export type SiteTypeResponse = Schema.Schema.Type<typeof SiteTypeResponseSchema>

export const getVVersionAreasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })),
  response: Schema.toStandardSchemaV1(AreaResponseSchema),
})

export const getVVersionAreasAreaIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ area_Ids: Schema.String, version: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AreaResponseSchema),
})

export const getVVersionQualityDailyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, start_date: Schema.String, end_date: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DailyQualityResponseSchema),
})

export const getVVersionQualityOverallHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sites: Schema.String, start_date: Schema.String, end_date: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OverallQualityResponseSchema),
})

export const getVVersionReportsReportTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ report_type: Schema.String, version: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sites: Schema.String,
      start_date: Schema.String,
      end_date: Schema.String,
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      reportSubTypeId: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getVVersionReportsStartDateToEndDateReportTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      report_type: Schema.String,
      start_date: Schema.String,
      end_date: Schema.String,
      version: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sites: Schema.String,
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      reportSubTypeId: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getVVersionSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })),
  response: Schema.toStandardSchemaV1(SiteResponseSchema),
})

export const getVVersionSitesSiteIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_Ids: Schema.String, version: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SiteResponseSchema),
})

export const getVVersionSitetypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })),
  response: Schema.toStandardSchemaV1(SiteTypeResponseSchema),
})

export const getVVersionSitetypesSiteTypeIdSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      siteType_Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      version: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteTypeLayerSchema),
})
