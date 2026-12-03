import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AvailabilitySchema = Schema.Struct({
  advertiserId: Schema.optionalKey(Schema.String.annotate({ description: 'DS advertiser ID.' })),
  agencyId: Schema.optionalKey(Schema.String.annotate({ description: 'DS agency ID.' })),
  availabilityTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time by which all conversions have been uploaded, in epoch millis UTC.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer ID of a client account in the new Search Ads 360 experience.',
    }),
  ),
  segmentationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
    }),
  ),
  segmentationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
    }),
  ),
  segmentationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The segmentation type that this availability is for (its default value is `FLOODLIGHT`).',
    }),
  ),
}).annotate({
  description: 'A message containing availability data relevant to DoubleClick Search.',
})

export type Availability = Schema.Schema.Type<typeof AvailabilitySchema>

export const CustomDimensionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Custom dimension name.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Custom dimension value.' })),
}).annotate({ description: 'A message containing the custom dimension.' })

export type CustomDimension = Schema.Schema.Type<typeof CustomDimensionSchema>

export const CustomMetricSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Custom metric name.' })),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Custom metric numeric value.' }),
  ),
}).annotate({ description: 'A message containing the custom metric.' })

export type CustomMetric = Schema.Schema.Type<typeof CustomMetricSchema>

export const ConversionSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(Schema.String.annotate({ description: 'DS ad group ID.' })),
  adId: Schema.optionalKey(Schema.String.annotate({ description: 'DS ad ID.' })),
  advertiserId: Schema.optionalKey(Schema.String.annotate({ description: 'DS advertiser ID.' })),
  agencyId: Schema.optionalKey(Schema.String.annotate({ description: 'DS agency ID.' })),
  attributionModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Available to advertisers only after contacting DoubleClick Search customer support.',
    }),
  ),
  campaignId: Schema.optionalKey(Schema.String.annotate({ description: 'DS campaign ID.' })),
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sales channel for the product. Acceptable values are: - "`local`": a physical store - "`online`": an online store ',
    }),
  ),
  clickId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DS click ID for the conversion.' }),
  ),
  conversionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For offline conversions, advertisers provide this ID. Advertisers can specify any ID that is meaningful to them. Each conversion in a request must specify a unique ID, and the combination of ID and timestamp must be unique amongst all conversions within the advertiser. For online conversions, DS copies the `dsConversionId` or `floodlightOrderId` into this property depending on the advertiser's Floodlight instructions.",
    }),
  ),
  conversionModifiedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the conversion was last modified, in epoch millis UTC.',
    }),
  ),
  conversionTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the conversion took place, in epoch millis UTC.',
    }),
  ),
  countMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Available to advertisers only after contacting DoubleClick Search customer support.',
    }),
  ),
  criterionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DS criterion (keyword) ID.' }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The currency code for the conversion's revenue. Should be in ISO 4217 alphabetic (3-char) format.",
    }),
  ),
  customDimension: Schema.optionalKey(
    Schema.Array(CustomDimensionSchema).annotate({
      description:
        'Custom dimensions for the conversion, which can be used to filter data in a report.',
    }),
  ),
  customMetric: Schema.optionalKey(
    Schema.Array(CustomMetricSchema).annotate({
      description: 'Custom metrics for the conversion.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer ID of a client account in the new Search Ads 360 experience.',
    }),
  ),
  deviceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of device on which the conversion occurred.' }),
  ),
  dsConversionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID that DoubleClick Search generates for each conversion.',
    }),
  ),
  engineAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DS engine account ID.' }),
  ),
  floodlightOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Floodlight order ID provided by the advertiser for the conversion.',
    }),
  ),
  inventoryAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID that DS generates and uses to uniquely identify the inventory account that contains the product.',
    }),
  ),
  productCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country registered for the Merchant Center feed that contains the product. Use an ISO 3166 code to specify a country.',
    }),
  ),
  productGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DS product group ID.' }),
  ),
  productId: Schema.optionalKey(Schema.String.annotate({ description: 'The product ID (SKU).' })),
  productLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language registered for the Merchant Center feed that contains the product. Use an ISO 639 code to specify a language.',
    }),
  ),
  quantityMillis: Schema.optionalKey(
    Schema.String.annotate({ description: 'The quantity of this conversion, in millis.' }),
  ),
  revenueMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The revenue amount of this `TRANSACTION` conversion, in micros (value multiplied by 1000000, no decimal). For example, to specify a revenue value of "10" enter "10000000" (10 million) in your request.',
    }),
  ),
  segmentationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
    }),
  ),
  segmentationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
    }),
  ),
  segmentationType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The segmentation type of this conversion (for example, `FLOODLIGHT`).',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the conversion, that is, either `ACTIVE` or `REMOVED`. Note: state DELETED is deprecated.',
    }),
  ),
  storeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the local store for which the product was advertised. Applicable only when the channel is "`local`".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the conversion, that is, either `ACTION` or `TRANSACTION`. An `ACTION` conversion is an action by the user that has no monetarily quantifiable value, while a `TRANSACTION` conversion is an action that does have a monetarily quantifiable value. Examples are email list signups (`ACTION`) versus ecommerce purchases (`TRANSACTION`).',
    }),
  ),
}).annotate({ description: 'A conversion containing data relevant to DoubleClick Search.' })

export type Conversion = Schema.Schema.Type<typeof ConversionSchema>

export const ConversionListSchema = Schema.Struct({
  conversion: Schema.optionalKey(
    Schema.Array(ConversionSchema).annotate({ description: 'The conversions being requested.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
    }),
  ),
}).annotate({ description: 'A list of conversions.' })

export type ConversionList = Schema.Schema.Type<typeof ConversionListSchema>

export const IdMappingFileSchema = Schema.Struct({}).annotate({
  description:
    'File returned to https://developers.google.com/search-ads/v2/reference/reports/getIdMappingFile.',
})

export type IdMappingFile = Schema.Schema.Type<typeof IdMappingFileSchema>

export const ReportApiColumnSpecSchema = Schema.Struct({
  columnName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of a DoubleClick Search column to include in the report.',
    }),
  ),
  customDimensionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Segments a report by a custom dimension. The report must be scoped to an advertiser or lower, and the custom dimension must already be set up in DoubleClick Search. The custom dimension name, which appears in DoubleClick Search, is case sensitive.\\ If used in a conversion report, returns the value of the specified custom dimension for the given conversion, if set. This column does not segment the conversion report.',
    }),
  ),
  customMetricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a custom metric to include in the report. The report must be scoped to an advertiser or lower, and the custom metric must already be set up in DoubleClick Search. The custom metric name, which appears in DoubleClick Search, is case sensitive.',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inclusive day in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `startDate`.',
    }),
  ),
  groupByColumn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Synchronous report only. Set to `true` to group by this column. Defaults to `false`.',
    }),
  ),
  headerText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text used to identify this column in the report output; defaults to `columnName` or `savedColumnName` when not specified. This can be used to prevent collisions between DoubleClick Search columns and saved columns with the same name.',
    }),
  ),
  platformSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The platform that is used to provide data for the custom dimension. Acceptable values are "floodlight".',
    }),
  ),
  productReportPerspective: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Returns metrics only for a specific type of product activity. Accepted values are: - "`sold`": returns metrics only for products that were sold - "`advertised`": returns metrics only for products that were advertised in a Shopping campaign, and that might or might not have been sold ',
    }),
  ),
  savedColumnName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a saved column to include in the report. The report must be scoped at advertiser or lower, and this saved column must already be created in the DoubleClick Search UI.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inclusive date in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `endDate`.',
    }),
  ),
}).annotate({ description: 'A request object used to create a DoubleClick Search report.' })

export type ReportApiColumnSpec = Schema.Schema.Type<typeof ReportApiColumnSpecSchema>

export const ReportRequestSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(ReportApiColumnSpecSchema).annotate({
      description:
        'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
    }),
  ),
  downloadFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(
          ReportApiColumnSpecSchema.annotate({
            description:
              'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
          }),
        ),
        operator: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Operator to use in the filter. See the filter reference for a list of available operators.',
          }),
        ),
        values: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
          }),
        ),
      }),
    ).annotate({
      description:
        'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
    }),
  ),
  includeDeletedEntities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
    }),
  ),
  includeRemovedEntities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if removed entities should be included in the report. Defaults to `false`.',
    }),
  ),
  maxRowsPerFile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(
          ReportApiColumnSpecSchema.annotate({
            description:
              'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
          }),
        ),
        sortOrder: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The sort direction, which is either `ascending` or `descending`.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
    }),
  ),
  reportScope: Schema.optionalKey(
    Schema.Struct({
      adGroupId: Schema.optionalKey(Schema.String.annotate({ description: 'DS ad group ID.' })),
      adId: Schema.optionalKey(Schema.String.annotate({ description: 'DS ad ID.' })),
      advertiserId: Schema.optionalKey(
        Schema.String.annotate({ description: 'DS advertiser ID.' }),
      ),
      agencyId: Schema.optionalKey(Schema.String.annotate({ description: 'DS agency ID.' })),
      campaignId: Schema.optionalKey(Schema.String.annotate({ description: 'DS campaign ID.' })),
      engineAccountId: Schema.optionalKey(
        Schema.String.annotate({ description: 'DS engine account ID.' }),
      ),
      keywordId: Schema.optionalKey(Schema.String.annotate({ description: 'DS keyword ID.' })),
    }).annotate({
      description:
        'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
    }),
  ),
  reportType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
    }),
  ),
  startRow: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
    }),
  ),
  statisticsCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
    }),
  ),
  timeRange: Schema.optionalKey(
    Schema.Struct({
      changedAttributesSinceTimestamp: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
        }),
      ),
      changedMetricsSinceTimestamp: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
        }),
      ),
      endDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Inclusive date in YYYY-MM-DD format.' }),
      ),
      startDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Inclusive date in YYYY-MM-DD format.' }),
      ),
    }).annotate({
      description:
        'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
    }),
  ),
  verifySingleTimeZone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
    }),
  ),
}).annotate({ description: 'A request object used to create a DoubleClick Search report.' })

export type ReportRequest = Schema.Schema.Type<typeof ReportRequestSchema>

export const ReportRowSchema = Schema.Record(
  Schema.String,
  Schema.Unknown.annotate({
    description:
      'Indicates the columns that are represented in this row. That is, each key corresponds to a column with a non-empty cell in this row.',
  }),
).annotate({ description: 'A row in a DoubleClick Search report.' })

export type ReportRow = Schema.Schema.Type<typeof ReportRowSchema>

export const ReportSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        byteCount: Schema.optionalKey(
          Schema.String.annotate({ description: 'The size of this report file in bytes.' }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ description: 'Use this url to download the report file.' }),
        ),
      }),
    ).annotate({
      description:
        'Asynchronous report only. Contains a list of generated report files once the report has successfully completed.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Asynchronous report only. Id of the report.' }),
  ),
  isReportReady: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Asynchronous report only. True if and only if the report has completed successfully and the report files are ready to be downloaded.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies this as a Report resource. Value: the fixed string `doubleclicksearch#report`.',
    }),
  ),
  request: Schema.optionalKey(
    ReportRequestSchema.annotate({
      description:
        'The request that created the report. Optional fields not specified in the original request are filled with default values.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of report rows generated by the report, not including headers.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(ReportRowSchema).annotate({
      description: 'Synchronous report only. Generated report rows.',
    }),
  ),
  statisticsCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency code of all monetary values produced in the report, including values that are set by users (e.g., keyword bid settings) and metrics (e.g., cost and revenue). The currency code of a report is determined by the `statisticsCurrency` field of the report request.',
    }),
  ),
  statisticsTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If all statistics of the report are sourced from the same time zone, this would be it. Otherwise the field is unset.',
    }),
  ),
}).annotate({
  description:
    'A DoubleClick Search report. This object contains the report request, some report metadata such as currency code, and the generated report rows or report files.',
})

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const SavedColumnSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies this as a SavedColumn resource. Value: the fixed string doubleclicksearch#savedColumn.',
    }),
  ),
  savedColumnName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the saved column.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of data this saved column will produce.' }),
  ),
}).annotate({ description: 'A saved column' })

export type SavedColumn = Schema.Schema.Type<typeof SavedColumnSchema>

export const SavedColumnListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(SavedColumnSchema).annotate({ description: 'The saved columns being requested.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies this as a SavedColumnList resource. Value: the fixed string doubleclicksearch#savedColumnList.',
    }),
  ),
}).annotate({
  description:
    "A list of saved columns. Advertisers create saved columns to report on Floodlight activities, Google Analytics goals, or custom KPIs. To request reports with saved columns, you'll need the saved column names that are available from this list.",
})

export type SavedColumnList = Schema.Schema.Type<typeof SavedColumnListSchema>

export const UpdateAvailabilityRequestSchema = Schema.Struct({
  availabilities: Schema.optionalKey(
    Schema.Array(AvailabilitySchema).annotate({
      description: 'The availabilities being requested.',
    }),
  ),
}).annotate({ description: 'The request to update availability.' })

export type UpdateAvailabilityRequest = Schema.Schema.Type<typeof UpdateAvailabilityRequestSchema>

export const UpdateAvailabilityResponseSchema = Schema.Struct({
  availabilities: Schema.optionalKey(
    Schema.Array(AvailabilitySchema).annotate({
      description: 'The availabilities being returned.',
    }),
  ),
}).annotate({ description: 'The response to a update availability request.' })

export type UpdateAvailabilityResponse = Schema.Schema.Type<typeof UpdateAvailabilityResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agencyId: Schema.String,
        advertiserId: Schema.String,
        engineAccountId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(20091101),
            Schema.isLessThanOrEqualTo(99991231),
          ),
        rowCount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
        startDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(20091101),
            Schema.isLessThanOrEqualTo(99991231),
          ),
        startRow: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        adGroupId: Schema.optionalKey(Schema.String),
        adId: Schema.optionalKey(Schema.String),
        campaignId: Schema.optionalKey(Schema.String),
        criterionId: Schema.optionalKey(Schema.String),
        customerId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ConversionListSchema),
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ agencyId: Schema.String, advertiserId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IdMappingFileSchema),
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ agencyId: Schema.String, advertiserId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(SavedColumnListSchema),
  })

export const putDoubleclicksearchV2ConversionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConversionListSchema),
  response: Schema.toStandardSchemaV1(ConversionListSchema),
})

export const postDoubleclicksearchV2ConversionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConversionListSchema),
  response: Schema.toStandardSchemaV1(ConversionListSchema),
})

export const postDoubleclicksearchV2ConversionUpdateAvailabilityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAvailabilityRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateAvailabilityResponseSchema),
})

export const getDoubleclicksearchV2CustomerCustomerIdConversionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(20091101),
          Schema.isLessThanOrEqualTo(99991231),
        ),
      rowCount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000)),
      startDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(20091101),
          Schema.isLessThanOrEqualTo(99991231),
        ),
      startRow: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      adGroupId: Schema.optionalKey(Schema.String),
      adId: Schema.optionalKey(Schema.String),
      advertiserId: Schema.optionalKey(Schema.String),
      agencyId: Schema.optionalKey(Schema.String),
      campaignId: Schema.optionalKey(Schema.String),
      criterionId: Schema.optionalKey(Schema.String),
      engineAccountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConversionListSchema),
})

export const postDoubleclicksearchV2ReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportRequestSchema),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const postDoubleclicksearchV2ReportsGenerateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportRequestSchema),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const getDoubleclicksearchV2ReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reportId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const getDoubleclicksearchV2ReportsReportIdFilesReportFragmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportId: Schema.String,
      reportFragment: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})
