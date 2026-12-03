import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AvailabilitySchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(v.string(), v.description('DS advertiser ID.')),
      agencyId: v.pipe(v.string(), v.description('DS agency ID.')),
      availabilityTimestamp: v.pipe(
        v.string(),
        v.description('The time by which all conversions have been uploaded, in epoch millis UTC.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description('Customer ID of a client account in the new Search Ads 360 experience.'),
      ),
      segmentationId: v.pipe(
        v.string(),
        v.description(
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
        ),
      ),
      segmentationName: v.pipe(
        v.string(),
        v.description(
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
        ),
      ),
      segmentationType: v.pipe(
        v.string(),
        v.description(
          'The segmentation type that this availability is for (its default value is `FLOODLIGHT`).',
        ),
      ),
    }),
  ),
  v.description('A message containing availability data relevant to DoubleClick Search.'),
)

export type Availability = v.InferOutput<typeof AvailabilitySchema>

export const CustomDimensionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Custom dimension name.')),
      value: v.pipe(v.string(), v.description('Custom dimension value.')),
    }),
  ),
  v.description('A message containing the custom dimension.'),
)

export type CustomDimension = v.InferOutput<typeof CustomDimensionSchema>

export const CustomMetricSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Custom metric name.')),
      value: v.pipe(v.number(), v.description('Custom metric numeric value.')),
    }),
  ),
  v.description('A message containing the custom metric.'),
)

export type CustomMetric = v.InferOutput<typeof CustomMetricSchema>

export const ConversionSchema = v.pipe(
  v.partial(
    v.object({
      adGroupId: v.pipe(v.string(), v.description('DS ad group ID.')),
      adId: v.pipe(v.string(), v.description('DS ad ID.')),
      advertiserId: v.pipe(v.string(), v.description('DS advertiser ID.')),
      agencyId: v.pipe(v.string(), v.description('DS agency ID.')),
      attributionModel: v.pipe(
        v.string(),
        v.description(
          'Available to advertisers only after contacting DoubleClick Search customer support.',
        ),
      ),
      campaignId: v.pipe(v.string(), v.description('DS campaign ID.')),
      channel: v.pipe(
        v.string(),
        v.description(
          'Sales channel for the product. Acceptable values are: - "`local`": a physical store - "`online`": an online store ',
        ),
      ),
      clickId: v.pipe(v.string(), v.description('DS click ID for the conversion.')),
      conversionId: v.pipe(
        v.string(),
        v.description(
          "For offline conversions, advertisers provide this ID. Advertisers can specify any ID that is meaningful to them. Each conversion in a request must specify a unique ID, and the combination of ID and timestamp must be unique amongst all conversions within the advertiser. For online conversions, DS copies the `dsConversionId` or `floodlightOrderId` into this property depending on the advertiser's Floodlight instructions.",
        ),
      ),
      conversionModifiedTimestamp: v.pipe(
        v.string(),
        v.description('The time at which the conversion was last modified, in epoch millis UTC.'),
      ),
      conversionTimestamp: v.pipe(
        v.string(),
        v.description('The time at which the conversion took place, in epoch millis UTC.'),
      ),
      countMillis: v.pipe(
        v.string(),
        v.description(
          'Available to advertisers only after contacting DoubleClick Search customer support.',
        ),
      ),
      criterionId: v.pipe(v.string(), v.description('DS criterion (keyword) ID.')),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          "The currency code for the conversion's revenue. Should be in ISO 4217 alphabetic (3-char) format.",
        ),
      ),
      customDimension: v.pipe(
        v.array(CustomDimensionSchema),
        v.description(
          'Custom dimensions for the conversion, which can be used to filter data in a report.',
        ),
      ),
      customMetric: v.pipe(
        v.array(CustomMetricSchema),
        v.description('Custom metrics for the conversion.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description('Customer ID of a client account in the new Search Ads 360 experience.'),
      ),
      deviceType: v.pipe(
        v.string(),
        v.description('The type of device on which the conversion occurred.'),
      ),
      dsConversionId: v.pipe(
        v.string(),
        v.description('ID that DoubleClick Search generates for each conversion.'),
      ),
      engineAccountId: v.pipe(v.string(), v.description('DS engine account ID.')),
      floodlightOrderId: v.pipe(
        v.string(),
        v.description('The Floodlight order ID provided by the advertiser for the conversion.'),
      ),
      inventoryAccountId: v.pipe(
        v.string(),
        v.description(
          'ID that DS generates and uses to uniquely identify the inventory account that contains the product.',
        ),
      ),
      productCountry: v.pipe(
        v.string(),
        v.description(
          'The country registered for the Merchant Center feed that contains the product. Use an ISO 3166 code to specify a country.',
        ),
      ),
      productGroupId: v.pipe(v.string(), v.description('DS product group ID.')),
      productId: v.pipe(v.string(), v.description('The product ID (SKU).')),
      productLanguage: v.pipe(
        v.string(),
        v.description(
          'The language registered for the Merchant Center feed that contains the product. Use an ISO 639 code to specify a language.',
        ),
      ),
      quantityMillis: v.pipe(
        v.string(),
        v.description('The quantity of this conversion, in millis.'),
      ),
      revenueMicros: v.pipe(
        v.string(),
        v.description(
          'The revenue amount of this `TRANSACTION` conversion, in micros (value multiplied by 1000000, no decimal). For example, to specify a revenue value of "10" enter "10000000" (10 million) in your request.',
        ),
      ),
      segmentationId: v.pipe(
        v.string(),
        v.description(
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
        ),
      ),
      segmentationName: v.pipe(
        v.string(),
        v.description(
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
        ),
      ),
      segmentationType: v.pipe(
        v.string(),
        v.description('The segmentation type of this conversion (for example, `FLOODLIGHT`).'),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'The state of the conversion, that is, either `ACTIVE` or `REMOVED`. Note: state DELETED is deprecated.',
        ),
      ),
      storeId: v.pipe(
        v.string(),
        v.description(
          'The ID of the local store for which the product was advertised. Applicable only when the channel is "`local`".',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the conversion, that is, either `ACTION` or `TRANSACTION`. An `ACTION` conversion is an action by the user that has no monetarily quantifiable value, while a `TRANSACTION` conversion is an action that does have a monetarily quantifiable value. Examples are email list signups (`ACTION`) versus ecommerce purchases (`TRANSACTION`).',
        ),
      ),
    }),
  ),
  v.description('A conversion containing data relevant to DoubleClick Search.'),
)

export type Conversion = v.InferOutput<typeof ConversionSchema>

export const ConversionListSchema = v.pipe(
  v.partial(
    v.object({
      conversion: v.pipe(
        v.array(ConversionSchema),
        v.description('The conversions being requested.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
        ),
      ),
    }),
  ),
  v.description('A list of conversions.'),
)

export type ConversionList = v.InferOutput<typeof ConversionListSchema>

export const IdMappingFileSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'File returned to https://developers.google.com/search-ads/v2/reference/reports/getIdMappingFile.',
  ),
)

export type IdMappingFile = v.InferOutput<typeof IdMappingFileSchema>

export const ReportApiColumnSpecSchema = v.pipe(
  v.partial(
    v.object({
      columnName: v.pipe(
        v.string(),
        v.description('Name of a DoubleClick Search column to include in the report.'),
      ),
      customDimensionName: v.pipe(
        v.string(),
        v.description(
          'Segments a report by a custom dimension. The report must be scoped to an advertiser or lower, and the custom dimension must already be set up in DoubleClick Search. The custom dimension name, which appears in DoubleClick Search, is case sensitive.\\ If used in a conversion report, returns the value of the specified custom dimension for the given conversion, if set. This column does not segment the conversion report.',
        ),
      ),
      customMetricName: v.pipe(
        v.string(),
        v.description(
          'Name of a custom metric to include in the report. The report must be scoped to an advertiser or lower, and the custom metric must already be set up in DoubleClick Search. The custom metric name, which appears in DoubleClick Search, is case sensitive.',
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.description(
          'Inclusive day in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `startDate`.',
        ),
      ),
      groupByColumn: v.pipe(
        v.boolean(),
        v.description(
          'Synchronous report only. Set to `true` to group by this column. Defaults to `false`.',
        ),
      ),
      headerText: v.pipe(
        v.string(),
        v.description(
          'Text used to identify this column in the report output; defaults to `columnName` or `savedColumnName` when not specified. This can be used to prevent collisions between DoubleClick Search columns and saved columns with the same name.',
        ),
      ),
      platformSource: v.pipe(
        v.string(),
        v.description(
          'The platform that is used to provide data for the custom dimension. Acceptable values are "floodlight".',
        ),
      ),
      productReportPerspective: v.pipe(
        v.string(),
        v.description(
          'Returns metrics only for a specific type of product activity. Accepted values are: - "`sold`": returns metrics only for products that were sold - "`advertised`": returns metrics only for products that were advertised in a Shopping campaign, and that might or might not have been sold ',
        ),
      ),
      savedColumnName: v.pipe(
        v.string(),
        v.description(
          'Name of a saved column to include in the report. The report must be scoped at advertiser or lower, and this saved column must already be created in the DoubleClick Search UI.',
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.description(
          'Inclusive date in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `endDate`.',
        ),
      ),
    }),
  ),
  v.description('A request object used to create a DoubleClick Search report.'),
)

export type ReportApiColumnSpec = v.InferOutput<typeof ReportApiColumnSpecSchema>

export const ReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(ReportApiColumnSpecSchema),
        v.description(
          'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
        ),
      ),
      downloadFormat: v.pipe(
        v.string(),
        v.description(
          'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
        ),
      ),
      filters: v.pipe(
        v.array(
          v.partial(
            v.object({
              column: v.pipe(
                ReportApiColumnSpecSchema,
                v.description(
                  'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
                ),
              ),
              operator: v.pipe(
                v.string(),
                v.description(
                  'Operator to use in the filter. See the filter reference for a list of available operators.',
                ),
              ),
              values: v.pipe(
                v.array(v.any()),
                v.description(
                  'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
        ),
      ),
      includeDeletedEntities: v.pipe(
        v.boolean(),
        v.description(
          'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
        ),
      ),
      includeRemovedEntities: v.pipe(
        v.boolean(),
        v.description(
          'Determines if removed entities should be included in the report. Defaults to `false`.',
        ),
      ),
      maxRowsPerFile: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
        ),
      ),
      orderBy: v.pipe(
        v.array(
          v.partial(
            v.object({
              column: v.pipe(
                ReportApiColumnSpecSchema,
                v.description(
                  'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
                ),
              ),
              sortOrder: v.pipe(
                v.string(),
                v.description('The sort direction, which is either `ascending` or `descending`.'),
              ),
            }),
          ),
        ),
        v.description(
          'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
        ),
      ),
      reportScope: v.pipe(
        v.partial(
          v.object({
            adGroupId: v.pipe(v.string(), v.description('DS ad group ID.')),
            adId: v.pipe(v.string(), v.description('DS ad ID.')),
            advertiserId: v.pipe(v.string(), v.description('DS advertiser ID.')),
            agencyId: v.pipe(v.string(), v.description('DS agency ID.')),
            campaignId: v.pipe(v.string(), v.description('DS campaign ID.')),
            engineAccountId: v.pipe(v.string(), v.description('DS engine account ID.')),
            keywordId: v.pipe(v.string(), v.description('DS keyword ID.')),
          }),
        ),
        v.description(
          'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
        ),
      ),
      reportType: v.pipe(
        v.string(),
        v.description(
          'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
        ),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
        ),
      ),
      startRow: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
        ),
      ),
      statisticsCurrency: v.pipe(
        v.string(),
        v.description(
          'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
        ),
      ),
      timeRange: v.pipe(
        v.partial(
          v.object({
            changedAttributesSinceTimestamp: v.pipe(
              v.string(),
              v.description(
                'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
              ),
            ),
            changedMetricsSinceTimestamp: v.pipe(
              v.string(),
              v.description(
                'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
              ),
            ),
            endDate: v.pipe(v.string(), v.description('Inclusive date in YYYY-MM-DD format.')),
            startDate: v.pipe(v.string(), v.description('Inclusive date in YYYY-MM-DD format.')),
          }),
        ),
        v.description(
          'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
        ),
      ),
      verifySingleTimeZone: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
        ),
      ),
    }),
  ),
  v.description('A request object used to create a DoubleClick Search report.'),
)

export type ReportRequest = v.InferOutput<typeof ReportRequestSchema>

export const ReportRowSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.any(),
      v.description(
        'Indicates the columns that are represented in this row. That is, each key corresponds to a column with a non-empty cell in this row.',
      ),
    ),
  ),
  v.description('A row in a DoubleClick Search report.'),
)

export type ReportRow = v.InferOutput<typeof ReportRowSchema>

export const ReportSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(
        v.array(
          v.partial(
            v.object({
              byteCount: v.pipe(
                v.string(),
                v.description('The size of this report file in bytes.'),
              ),
              url: v.pipe(v.string(), v.description('Use this url to download the report file.')),
            }),
          ),
        ),
        v.description(
          'Asynchronous report only. Contains a list of generated report files once the report has successfully completed.',
        ),
      ),
      id: v.pipe(v.string(), v.description('Asynchronous report only. Id of the report.')),
      isReportReady: v.pipe(
        v.boolean(),
        v.description(
          'Asynchronous report only. True if and only if the report has completed successfully and the report files are ready to be downloaded.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies this as a Report resource. Value: the fixed string `doubleclicksearch#report`.',
        ),
      ),
      request: v.pipe(
        ReportRequestSchema,
        v.description(
          'The request that created the report. Optional fields not specified in the original request are filled with default values.',
        ),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of report rows generated by the report, not including headers.'),
      ),
      rows: v.pipe(
        v.array(ReportRowSchema),
        v.description('Synchronous report only. Generated report rows.'),
      ),
      statisticsCurrencyCode: v.pipe(
        v.string(),
        v.description(
          'The currency code of all monetary values produced in the report, including values that are set by users (e.g., keyword bid settings) and metrics (e.g., cost and revenue). The currency code of a report is determined by the `statisticsCurrency` field of the report request.',
        ),
      ),
      statisticsTimeZone: v.pipe(
        v.string(),
        v.description(
          'If all statistics of the report are sourced from the same time zone, this would be it. Otherwise the field is unset.',
        ),
      ),
    }),
  ),
  v.description(
    'A DoubleClick Search report. This object contains the report request, some report metadata such as currency code, and the generated report rows or report files.',
  ),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const SavedColumnSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies this as a SavedColumn resource. Value: the fixed string doubleclicksearch#savedColumn.',
        ),
      ),
      savedColumnName: v.pipe(v.string(), v.description('The name of the saved column.')),
      type: v.pipe(v.string(), v.description('The type of data this saved column will produce.')),
    }),
  ),
  v.description('A saved column'),
)

export type SavedColumn = v.InferOutput<typeof SavedColumnSchema>

export const SavedColumnListSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(SavedColumnSchema),
        v.description('The saved columns being requested.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies this as a SavedColumnList resource. Value: the fixed string doubleclicksearch#savedColumnList.',
        ),
      ),
    }),
  ),
  v.description(
    "A list of saved columns. Advertisers create saved columns to report on Floodlight activities, Google Analytics goals, or custom KPIs. To request reports with saved columns, you'll need the saved column names that are available from this list.",
  ),
)

export type SavedColumnList = v.InferOutput<typeof SavedColumnListSchema>

export const UpdateAvailabilityRequestSchema = v.pipe(
  v.partial(
    v.object({
      availabilities: v.pipe(
        v.array(AvailabilitySchema),
        v.description('The availabilities being requested.'),
      ),
    }),
  ),
  v.description('The request to update availability.'),
)

export type UpdateAvailabilityRequest = v.InferOutput<typeof UpdateAvailabilityRequestSchema>

export const UpdateAvailabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      availabilities: v.pipe(
        v.array(AvailabilitySchema),
        v.description('The availabilities being returned.'),
      ),
    }),
  ),
  v.description('The response to a update availability request.'),
)

export type UpdateAvailabilityResponse = v.InferOutput<typeof UpdateAvailabilityResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
    param: v.object({
      agencyId: v.string(),
      advertiserId: v.string(),
      engineAccountId: v.string(),
    }),
    query: v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      endDate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(20091101),
        v.maxValue(99991231),
      ),
      rowCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(20091101),
        v.maxValue(99991231),
      ),
      startRow: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      adGroupId: v.optional(v.string()),
      adId: v.optional(v.string()),
      campaignId: v.optional(v.string()),
      criterionId: v.optional(v.string()),
      customerId: v.optional(v.string()),
    }),
    response: ConversionListSchema,
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingHandler =
  defineHandler({
    param: v.object({ agencyId: v.string(), advertiserId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: IdMappingFileSchema,
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsHandler =
  defineHandler({
    param: v.object({ agencyId: v.string(), advertiserId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: SavedColumnListSchema,
  })

export const putDoubleclicksearchV2ConversionHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConversionListSchema,
  response: ConversionListSchema,
})

export const postDoubleclicksearchV2ConversionHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConversionListSchema,
  response: ConversionListSchema,
})

export const postDoubleclicksearchV2ConversionUpdateAvailabilityHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateAvailabilityRequestSchema,
  response: UpdateAvailabilityResponseSchema,
})

export const getDoubleclicksearchV2CustomerCustomerIdConversionHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    endDate: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(20091101),
      v.maxValue(99991231),
    ),
    rowCount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
    startDate: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(20091101),
      v.maxValue(99991231),
    ),
    startRow: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    adGroupId: v.optional(v.string()),
    adId: v.optional(v.string()),
    advertiserId: v.optional(v.string()),
    agencyId: v.optional(v.string()),
    campaignId: v.optional(v.string()),
    criterionId: v.optional(v.string()),
    engineAccountId: v.optional(v.string()),
  }),
  response: ConversionListSchema,
})

export const postDoubleclicksearchV2ReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportRequestSchema,
  response: ReportSchema,
})

export const postDoubleclicksearchV2ReportsGenerateHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportRequestSchema,
  response: ReportSchema,
})

export const getDoubleclicksearchV2ReportsReportIdHandler = defineHandler({
  param: v.object({ reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ReportSchema,
})

export const getDoubleclicksearchV2ReportsReportIdFilesReportFragmentHandler = defineHandler({
  param: v.object({
    reportId: v.string(),
    reportFragment: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})
