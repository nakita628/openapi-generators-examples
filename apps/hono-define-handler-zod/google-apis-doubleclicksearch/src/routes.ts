import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AvailabilitySchema = z
  .object({
    advertiserId: z.string().meta({ description: 'DS advertiser ID.' }).exactOptional(),
    agencyId: z.string().meta({ description: 'DS agency ID.' }).exactOptional(),
    availabilityTimestamp: z
      .string()
      .meta({
        description: 'The time by which all conversions have been uploaded, in epoch millis UTC.',
      })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description: 'Customer ID of a client account in the new Search Ads 360 experience.',
      })
      .exactOptional(),
    segmentationId: z
      .string()
      .meta({
        description:
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
      })
      .exactOptional(),
    segmentationName: z
      .string()
      .meta({
        description:
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
      })
      .exactOptional(),
    segmentationType: z
      .string()
      .meta({
        description:
          'The segmentation type that this availability is for (its default value is `FLOODLIGHT`).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A message containing availability data relevant to DoubleClick Search.' })

export type Availability = z.infer<typeof AvailabilitySchema>

export const CustomDimensionSchema = z
  .object({
    name: z.string().meta({ description: 'Custom dimension name.' }).exactOptional(),
    value: z.string().meta({ description: 'Custom dimension value.' }).exactOptional(),
  })
  .meta({ description: 'A message containing the custom dimension.' })

export type CustomDimension = z.infer<typeof CustomDimensionSchema>

export const CustomMetricSchema = z
  .object({
    name: z.string().meta({ description: 'Custom metric name.' }).exactOptional(),
    value: z.number().meta({ description: 'Custom metric numeric value.' }).exactOptional(),
  })
  .meta({ description: 'A message containing the custom metric.' })

export type CustomMetric = z.infer<typeof CustomMetricSchema>

export const ConversionSchema = z
  .object({
    adGroupId: z.string().meta({ description: 'DS ad group ID.' }).exactOptional(),
    adId: z.string().meta({ description: 'DS ad ID.' }).exactOptional(),
    advertiserId: z.string().meta({ description: 'DS advertiser ID.' }).exactOptional(),
    agencyId: z.string().meta({ description: 'DS agency ID.' }).exactOptional(),
    attributionModel: z
      .string()
      .meta({
        description:
          'Available to advertisers only after contacting DoubleClick Search customer support.',
      })
      .exactOptional(),
    campaignId: z.string().meta({ description: 'DS campaign ID.' }).exactOptional(),
    channel: z
      .string()
      .meta({
        description:
          'Sales channel for the product. Acceptable values are: - "`local`": a physical store - "`online`": an online store ',
      })
      .exactOptional(),
    clickId: z.string().meta({ description: 'DS click ID for the conversion.' }).exactOptional(),
    conversionId: z
      .string()
      .meta({
        description:
          "For offline conversions, advertisers provide this ID. Advertisers can specify any ID that is meaningful to them. Each conversion in a request must specify a unique ID, and the combination of ID and timestamp must be unique amongst all conversions within the advertiser. For online conversions, DS copies the `dsConversionId` or `floodlightOrderId` into this property depending on the advertiser's Floodlight instructions.",
      })
      .exactOptional(),
    conversionModifiedTimestamp: z
      .string()
      .meta({
        description: 'The time at which the conversion was last modified, in epoch millis UTC.',
      })
      .exactOptional(),
    conversionTimestamp: z
      .string()
      .meta({ description: 'The time at which the conversion took place, in epoch millis UTC.' })
      .exactOptional(),
    countMillis: z
      .string()
      .meta({
        description:
          'Available to advertisers only after contacting DoubleClick Search customer support.',
      })
      .exactOptional(),
    criterionId: z.string().meta({ description: 'DS criterion (keyword) ID.' }).exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          "The currency code for the conversion's revenue. Should be in ISO 4217 alphabetic (3-char) format.",
      })
      .exactOptional(),
    customDimension: z
      .array(CustomDimensionSchema)
      .meta({
        description:
          'Custom dimensions for the conversion, which can be used to filter data in a report.',
      })
      .exactOptional(),
    customMetric: z
      .array(CustomMetricSchema)
      .meta({ description: 'Custom metrics for the conversion.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description: 'Customer ID of a client account in the new Search Ads 360 experience.',
      })
      .exactOptional(),
    deviceType: z
      .string()
      .meta({ description: 'The type of device on which the conversion occurred.' })
      .exactOptional(),
    dsConversionId: z
      .string()
      .meta({ description: 'ID that DoubleClick Search generates for each conversion.' })
      .exactOptional(),
    engineAccountId: z.string().meta({ description: 'DS engine account ID.' }).exactOptional(),
    floodlightOrderId: z
      .string()
      .meta({
        description: 'The Floodlight order ID provided by the advertiser for the conversion.',
      })
      .exactOptional(),
    inventoryAccountId: z
      .string()
      .meta({
        description:
          'ID that DS generates and uses to uniquely identify the inventory account that contains the product.',
      })
      .exactOptional(),
    productCountry: z
      .string()
      .meta({
        description:
          'The country registered for the Merchant Center feed that contains the product. Use an ISO 3166 code to specify a country.',
      })
      .exactOptional(),
    productGroupId: z.string().meta({ description: 'DS product group ID.' }).exactOptional(),
    productId: z.string().meta({ description: 'The product ID (SKU).' }).exactOptional(),
    productLanguage: z
      .string()
      .meta({
        description:
          'The language registered for the Merchant Center feed that contains the product. Use an ISO 639 code to specify a language.',
      })
      .exactOptional(),
    quantityMillis: z
      .string()
      .meta({ description: 'The quantity of this conversion, in millis.' })
      .exactOptional(),
    revenueMicros: z
      .string()
      .meta({
        description:
          'The revenue amount of this `TRANSACTION` conversion, in micros (value multiplied by 1000000, no decimal). For example, to specify a revenue value of "10" enter "10000000" (10 million) in your request.',
      })
      .exactOptional(),
    segmentationId: z
      .string()
      .meta({
        description:
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
      })
      .exactOptional(),
    segmentationName: z
      .string()
      .meta({
        description:
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
      })
      .exactOptional(),
    segmentationType: z
      .string()
      .meta({
        description: 'The segmentation type of this conversion (for example, `FLOODLIGHT`).',
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'The state of the conversion, that is, either `ACTIVE` or `REMOVED`. Note: state DELETED is deprecated.',
      })
      .exactOptional(),
    storeId: z
      .string()
      .meta({
        description:
          'The ID of the local store for which the product was advertised. Applicable only when the channel is "`local`".',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the conversion, that is, either `ACTION` or `TRANSACTION`. An `ACTION` conversion is an action by the user that has no monetarily quantifiable value, while a `TRANSACTION` conversion is an action that does have a monetarily quantifiable value. Examples are email list signups (`ACTION`) versus ecommerce purchases (`TRANSACTION`).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A conversion containing data relevant to DoubleClick Search.' })

export type Conversion = z.infer<typeof ConversionSchema>

export const ConversionListSchema = z
  .object({
    conversion: z
      .array(ConversionSchema)
      .meta({ description: 'The conversions being requested.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of conversions.' })

export type ConversionList = z.infer<typeof ConversionListSchema>

export const IdMappingFileSchema = z
  .object({})
  .meta({
    description:
      'File returned to https://developers.google.com/search-ads/v2/reference/reports/getIdMappingFile.',
  })

export type IdMappingFile = z.infer<typeof IdMappingFileSchema>

export const ReportApiColumnSpecSchema = z
  .object({
    columnName: z
      .string()
      .meta({ description: 'Name of a DoubleClick Search column to include in the report.' })
      .exactOptional(),
    customDimensionName: z
      .string()
      .meta({
        description:
          'Segments a report by a custom dimension. The report must be scoped to an advertiser or lower, and the custom dimension must already be set up in DoubleClick Search. The custom dimension name, which appears in DoubleClick Search, is case sensitive.\\ If used in a conversion report, returns the value of the specified custom dimension for the given conversion, if set. This column does not segment the conversion report.',
      })
      .exactOptional(),
    customMetricName: z
      .string()
      .meta({
        description:
          'Name of a custom metric to include in the report. The report must be scoped to an advertiser or lower, and the custom metric must already be set up in DoubleClick Search. The custom metric name, which appears in DoubleClick Search, is case sensitive.',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'Inclusive day in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `startDate`.',
      })
      .exactOptional(),
    groupByColumn: z
      .boolean()
      .meta({
        description:
          'Synchronous report only. Set to `true` to group by this column. Defaults to `false`.',
      })
      .exactOptional(),
    headerText: z
      .string()
      .meta({
        description:
          'Text used to identify this column in the report output; defaults to `columnName` or `savedColumnName` when not specified. This can be used to prevent collisions between DoubleClick Search columns and saved columns with the same name.',
      })
      .exactOptional(),
    platformSource: z
      .string()
      .meta({
        description:
          'The platform that is used to provide data for the custom dimension. Acceptable values are "floodlight".',
      })
      .exactOptional(),
    productReportPerspective: z
      .string()
      .meta({
        description:
          'Returns metrics only for a specific type of product activity. Accepted values are: - "`sold`": returns metrics only for products that were sold - "`advertised`": returns metrics only for products that were advertised in a Shopping campaign, and that might or might not have been sold ',
      })
      .exactOptional(),
    savedColumnName: z
      .string()
      .meta({
        description:
          'Name of a saved column to include in the report. The report must be scoped at advertiser or lower, and this saved column must already be created in the DoubleClick Search UI.',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'Inclusive date in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `endDate`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request object used to create a DoubleClick Search report.' })

export type ReportApiColumnSpec = z.infer<typeof ReportApiColumnSpecSchema>

export const ReportRequestSchema = z
  .object({
    columns: z
      .array(ReportApiColumnSpecSchema)
      .meta({
        description:
          'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
      })
      .exactOptional(),
    downloadFormat: z
      .string()
      .meta({
        description:
          'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
      })
      .exactOptional(),
    filters: z
      .array(
        z.object({
          column: ReportApiColumnSpecSchema.meta({
            description:
              'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
          }).exactOptional(),
          operator: z
            .string()
            .meta({
              description:
                'Operator to use in the filter. See the filter reference for a list of available operators.',
            })
            .exactOptional(),
          values: z
            .array(z.any())
            .meta({
              description:
                'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
      })
      .exactOptional(),
    includeDeletedEntities: z
      .boolean()
      .meta({
        description:
          'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
      })
      .exactOptional(),
    includeRemovedEntities: z
      .boolean()
      .meta({
        description:
          'Determines if removed entities should be included in the report. Defaults to `false`.',
      })
      .exactOptional(),
    maxRowsPerFile: z
      .int32()
      .meta({
        description:
          'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
      })
      .exactOptional(),
    orderBy: z
      .array(
        z.object({
          column: ReportApiColumnSpecSchema.meta({
            description:
              'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
          }).exactOptional(),
          sortOrder: z
            .string()
            .meta({
              description: 'The sort direction, which is either `ascending` or `descending`.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
      })
      .exactOptional(),
    reportScope: z
      .object({
        adGroupId: z.string().meta({ description: 'DS ad group ID.' }).exactOptional(),
        adId: z.string().meta({ description: 'DS ad ID.' }).exactOptional(),
        advertiserId: z.string().meta({ description: 'DS advertiser ID.' }).exactOptional(),
        agencyId: z.string().meta({ description: 'DS agency ID.' }).exactOptional(),
        campaignId: z.string().meta({ description: 'DS campaign ID.' }).exactOptional(),
        engineAccountId: z.string().meta({ description: 'DS engine account ID.' }).exactOptional(),
        keywordId: z.string().meta({ description: 'DS keyword ID.' }).exactOptional(),
      })
      .meta({
        description:
          'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
      })
      .exactOptional(),
    reportType: z
      .string()
      .meta({
        description:
          'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
      })
      .exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description:
          'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
      })
      .exactOptional(),
    startRow: z
      .int32()
      .meta({
        description:
          'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
      })
      .exactOptional(),
    statisticsCurrency: z
      .string()
      .meta({
        description:
          'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
      })
      .exactOptional(),
    timeRange: z
      .object({
        changedAttributesSinceTimestamp: z
          .string()
          .meta({
            description:
              'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
          })
          .exactOptional(),
        changedMetricsSinceTimestamp: z
          .string()
          .meta({
            description:
              'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ description: 'Inclusive date in YYYY-MM-DD format.' })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ description: 'Inclusive date in YYYY-MM-DD format.' })
          .exactOptional(),
      })
      .meta({
        description:
          'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
      })
      .exactOptional(),
    verifySingleTimeZone: z
      .boolean()
      .meta({
        description:
          'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request object used to create a DoubleClick Search report.' })

export type ReportRequest = z.infer<typeof ReportRequestSchema>

export const ReportRowSchema = z
  .record(
    z.string(),
    z
      .any()
      .meta({
        description:
          'Indicates the columns that are represented in this row. That is, each key corresponds to a column with a non-empty cell in this row.',
      }),
  )
  .meta({ description: 'A row in a DoubleClick Search report.' })

export type ReportRow = z.infer<typeof ReportRowSchema>

export const ReportSchema = z
  .object({
    files: z
      .array(
        z.object({
          byteCount: z
            .string()
            .meta({ description: 'The size of this report file in bytes.' })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'Use this url to download the report file.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Asynchronous report only. Contains a list of generated report files once the report has successfully completed.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Asynchronous report only. Id of the report.' })
      .exactOptional(),
    isReportReady: z
      .boolean()
      .meta({
        description:
          'Asynchronous report only. True if and only if the report has completed successfully and the report files are ready to be downloaded.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies this as a Report resource. Value: the fixed string `doubleclicksearch#report`.',
      })
      .exactOptional(),
    request: ReportRequestSchema.meta({
      description:
        'The request that created the report. Optional fields not specified in the original request are filled with default values.',
    }).exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description: 'The number of report rows generated by the report, not including headers.',
      })
      .exactOptional(),
    rows: z
      .array(ReportRowSchema)
      .meta({ description: 'Synchronous report only. Generated report rows.' })
      .exactOptional(),
    statisticsCurrencyCode: z
      .string()
      .meta({
        description:
          'The currency code of all monetary values produced in the report, including values that are set by users (e.g., keyword bid settings) and metrics (e.g., cost and revenue). The currency code of a report is determined by the `statisticsCurrency` field of the report request.',
      })
      .exactOptional(),
    statisticsTimeZone: z
      .string()
      .meta({
        description:
          'If all statistics of the report are sourced from the same time zone, this would be it. Otherwise the field is unset.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A DoubleClick Search report. This object contains the report request, some report metadata such as currency code, and the generated report rows or report files.',
  })

export type Report = z.infer<typeof ReportSchema>

export const SavedColumnSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies this as a SavedColumn resource. Value: the fixed string doubleclicksearch#savedColumn.',
      })
      .exactOptional(),
    savedColumnName: z
      .string()
      .meta({ description: 'The name of the saved column.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of data this saved column will produce.' })
      .exactOptional(),
  })
  .meta({ description: 'A saved column' })

export type SavedColumn = z.infer<typeof SavedColumnSchema>

export const SavedColumnListSchema = z
  .object({
    items: z
      .array(SavedColumnSchema)
      .meta({ description: 'The saved columns being requested.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies this as a SavedColumnList resource. Value: the fixed string doubleclicksearch#savedColumnList.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A list of saved columns. Advertisers create saved columns to report on Floodlight activities, Google Analytics goals, or custom KPIs. To request reports with saved columns, you'll need the saved column names that are available from this list.",
  })

export type SavedColumnList = z.infer<typeof SavedColumnListSchema>

export const UpdateAvailabilityRequestSchema = z
  .object({
    availabilities: z
      .array(AvailabilitySchema)
      .meta({ description: 'The availabilities being requested.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to update availability.' })

export type UpdateAvailabilityRequest = z.infer<typeof UpdateAvailabilityRequestSchema>

export const UpdateAvailabilityResponseSchema = z
  .object({
    availabilities: z
      .array(AvailabilitySchema)
      .meta({ description: 'The availabilities being returned.' })
      .exactOptional(),
  })
  .meta({ description: 'The response to a update availability request.' })

export type UpdateAvailabilityResponse = z.infer<typeof UpdateAvailabilityResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/doubleclicksearch':
          'View and manage your advertising data in DoubleClick Search',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/doubleclicksearch':
          'View and manage your advertising data in DoubleClick Search',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionHandler =
  defineHandler({
    param: z.object({
      agencyId: z.string(),
      advertiserId: z.string(),
      engineAccountId: z.string(),
    }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      endDate: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(20091101).max(99991231),
      ),
      rowCount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      ),
      startDate: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(20091101).max(99991231),
      ),
      startRow: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      adGroupId: z.string().exactOptional(),
      adId: z.string().exactOptional(),
      campaignId: z.string().exactOptional(),
      criterionId: z.string().exactOptional(),
      customerId: z.string().exactOptional(),
    }),
    response: ConversionListSchema,
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingHandler =
  defineHandler({
    param: z.object({ agencyId: z.string(), advertiserId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: IdMappingFileSchema,
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsHandler =
  defineHandler({
    param: z.object({ agencyId: z.string(), advertiserId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: SavedColumnListSchema,
  })

export const putDoubleclicksearchV2ConversionHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConversionListSchema,
  response: ConversionListSchema,
})

export const postDoubleclicksearchV2ConversionHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConversionListSchema,
  response: ConversionListSchema,
})

export const postDoubleclicksearchV2ConversionUpdateAvailabilityHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UpdateAvailabilityRequestSchema,
  response: UpdateAvailabilityResponseSchema,
})

export const getDoubleclicksearchV2CustomerCustomerIdConversionHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    endDate: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(20091101).max(99991231),
    ),
    rowCount: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    ),
    startDate: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(20091101).max(99991231),
    ),
    startRow: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    adGroupId: z.string().exactOptional(),
    adId: z.string().exactOptional(),
    advertiserId: z.string().exactOptional(),
    agencyId: z.string().exactOptional(),
    campaignId: z.string().exactOptional(),
    criterionId: z.string().exactOptional(),
    engineAccountId: z.string().exactOptional(),
  }),
  response: ConversionListSchema,
})

export const postDoubleclicksearchV2ReportsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportRequestSchema,
  response: ReportSchema,
})

export const postDoubleclicksearchV2ReportsGenerateHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportRequestSchema,
  response: ReportSchema,
})

export const getDoubleclicksearchV2ReportsReportIdHandler = defineHandler({
  param: z.object({ reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ReportSchema,
})

export const getDoubleclicksearchV2ReportsReportIdFilesReportFragmentHandler = defineHandler({
  param: z.object({
    reportId: z.string(),
    reportFragment: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})
