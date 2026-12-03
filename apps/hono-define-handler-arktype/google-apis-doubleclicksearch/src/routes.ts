import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AvailabilitySchema = type({
  'advertiserId?': type('string').describe('DS advertiser ID.'),
  'agencyId?': type('string').describe('DS agency ID.'),
  'availabilityTimestamp?': type('string').describe(
    'The time by which all conversions have been uploaded, in epoch millis UTC.',
  ),
  'customerId?': type('string').describe(
    'Customer ID of a client account in the new Search Ads 360 experience.',
  ),
  'segmentationId?': type('string').describe(
    'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
  ),
  'segmentationName?': type('string').describe(
    'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
  ),
  'segmentationType?': type('string').describe(
    'The segmentation type that this availability is for (its default value is `FLOODLIGHT`).',
  ),
}).describe('A message containing availability data relevant to DoubleClick Search.')

export type Availability = typeof AvailabilitySchema.infer

export const CustomDimensionSchema = type({
  'name?': type('string').describe('Custom dimension name.'),
  'value?': type('string').describe('Custom dimension value.'),
}).describe('A message containing the custom dimension.')

export type CustomDimension = typeof CustomDimensionSchema.infer

export const CustomMetricSchema = type({
  'name?': type('string').describe('Custom metric name.'),
  'value?': type('number').describe('Custom metric numeric value.'),
}).describe('A message containing the custom metric.')

export type CustomMetric = typeof CustomMetricSchema.infer

export const ConversionSchema = type({
  'adGroupId?': type('string').describe('DS ad group ID.'),
  'adId?': type('string').describe('DS ad ID.'),
  'advertiserId?': type('string').describe('DS advertiser ID.'),
  'agencyId?': type('string').describe('DS agency ID.'),
  'attributionModel?': type('string').describe(
    'Available to advertisers only after contacting DoubleClick Search customer support.',
  ),
  'campaignId?': type('string').describe('DS campaign ID.'),
  'channel?': type('string').describe(
    'Sales channel for the product. Acceptable values are: - "`local`": a physical store - "`online`": an online store ',
  ),
  'clickId?': type('string').describe('DS click ID for the conversion.'),
  'conversionId?': type('string').describe(
    "For offline conversions, advertisers provide this ID. Advertisers can specify any ID that is meaningful to them. Each conversion in a request must specify a unique ID, and the combination of ID and timestamp must be unique amongst all conversions within the advertiser. For online conversions, DS copies the `dsConversionId` or `floodlightOrderId` into this property depending on the advertiser's Floodlight instructions.",
  ),
  'conversionModifiedTimestamp?': type('string').describe(
    'The time at which the conversion was last modified, in epoch millis UTC.',
  ),
  'conversionTimestamp?': type('string').describe(
    'The time at which the conversion took place, in epoch millis UTC.',
  ),
  'countMillis?': type('string').describe(
    'Available to advertisers only after contacting DoubleClick Search customer support.',
  ),
  'criterionId?': type('string').describe('DS criterion (keyword) ID.'),
  'currencyCode?': type('string').describe(
    "The currency code for the conversion's revenue. Should be in ISO 4217 alphabetic (3-char) format.",
  ),
  'customDimension?': type(CustomDimensionSchema)
    .array()
    .describe(
      'Custom dimensions for the conversion, which can be used to filter data in a report.',
    ),
  'customMetric?': type(CustomMetricSchema).array().describe('Custom metrics for the conversion.'),
  'customerId?': type('string').describe(
    'Customer ID of a client account in the new Search Ads 360 experience.',
  ),
  'deviceType?': type('string').describe('The type of device on which the conversion occurred.'),
  'dsConversionId?': type('string').describe(
    'ID that DoubleClick Search generates for each conversion.',
  ),
  'engineAccountId?': type('string').describe('DS engine account ID.'),
  'floodlightOrderId?': type('string').describe(
    'The Floodlight order ID provided by the advertiser for the conversion.',
  ),
  'inventoryAccountId?': type('string').describe(
    'ID that DS generates and uses to uniquely identify the inventory account that contains the product.',
  ),
  'productCountry?': type('string').describe(
    'The country registered for the Merchant Center feed that contains the product. Use an ISO 3166 code to specify a country.',
  ),
  'productGroupId?': type('string').describe('DS product group ID.'),
  'productId?': type('string').describe('The product ID (SKU).'),
  'productLanguage?': type('string').describe(
    'The language registered for the Merchant Center feed that contains the product. Use an ISO 639 code to specify a language.',
  ),
  'quantityMillis?': type('string').describe('The quantity of this conversion, in millis.'),
  'revenueMicros?': type('string').describe(
    'The revenue amount of this `TRANSACTION` conversion, in micros (value multiplied by 1000000, no decimal). For example, to specify a revenue value of "10" enter "10000000" (10 million) in your request.',
  ),
  'segmentationId?': type('string').describe(
    'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
  ),
  'segmentationName?': type('string').describe(
    'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
  ),
  'segmentationType?': type('string').describe(
    'The segmentation type of this conversion (for example, `FLOODLIGHT`).',
  ),
  'state?': type('string').describe(
    'The state of the conversion, that is, either `ACTIVE` or `REMOVED`. Note: state DELETED is deprecated.',
  ),
  'storeId?': type('string').describe(
    'The ID of the local store for which the product was advertised. Applicable only when the channel is "`local`".',
  ),
  'type?': type('string').describe(
    'The type of the conversion, that is, either `ACTION` or `TRANSACTION`. An `ACTION` conversion is an action by the user that has no monetarily quantifiable value, while a `TRANSACTION` conversion is an action that does have a monetarily quantifiable value. Examples are email list signups (`ACTION`) versus ecommerce purchases (`TRANSACTION`).',
  ),
}).describe('A conversion containing data relevant to DoubleClick Search.')

export type Conversion = typeof ConversionSchema.infer

export const ConversionListSchema = type({
  'conversion?': type(ConversionSchema).array().describe('The conversions being requested.'),
  'kind?': type('string').describe(
    'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
  ),
}).describe('A list of conversions.')

export type ConversionList = typeof ConversionListSchema.infer

export const IdMappingFileSchema = type({}).describe(
  'File returned to https://developers.google.com/search-ads/v2/reference/reports/getIdMappingFile.',
)

export type IdMappingFile = typeof IdMappingFileSchema.infer

export const ReportApiColumnSpecSchema = type({
  'columnName?': type('string').describe(
    'Name of a DoubleClick Search column to include in the report.',
  ),
  'customDimensionName?': type('string').describe(
    'Segments a report by a custom dimension. The report must be scoped to an advertiser or lower, and the custom dimension must already be set up in DoubleClick Search. The custom dimension name, which appears in DoubleClick Search, is case sensitive.\\ If used in a conversion report, returns the value of the specified custom dimension for the given conversion, if set. This column does not segment the conversion report.',
  ),
  'customMetricName?': type('string').describe(
    'Name of a custom metric to include in the report. The report must be scoped to an advertiser or lower, and the custom metric must already be set up in DoubleClick Search. The custom metric name, which appears in DoubleClick Search, is case sensitive.',
  ),
  'endDate?': type('string').describe(
    'Inclusive day in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `startDate`.',
  ),
  'groupByColumn?': type('boolean').describe(
    'Synchronous report only. Set to `true` to group by this column. Defaults to `false`.',
  ),
  'headerText?': type('string').describe(
    'Text used to identify this column in the report output; defaults to `columnName` or `savedColumnName` when not specified. This can be used to prevent collisions between DoubleClick Search columns and saved columns with the same name.',
  ),
  'platformSource?': type('string').describe(
    'The platform that is used to provide data for the custom dimension. Acceptable values are "floodlight".',
  ),
  'productReportPerspective?': type('string').describe(
    'Returns metrics only for a specific type of product activity. Accepted values are: - "`sold`": returns metrics only for products that were sold - "`advertised`": returns metrics only for products that were advertised in a Shopping campaign, and that might or might not have been sold ',
  ),
  'savedColumnName?': type('string').describe(
    'Name of a saved column to include in the report. The report must be scoped at advertiser or lower, and this saved column must already be created in the DoubleClick Search UI.',
  ),
  'startDate?': type('string').describe(
    'Inclusive date in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `endDate`.',
  ),
}).describe('A request object used to create a DoubleClick Search report.')

export type ReportApiColumnSpec = typeof ReportApiColumnSpecSchema.infer

export const ReportRequestSchema = type({
  'columns?': type(ReportApiColumnSpecSchema)
    .array()
    .describe(
      'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
    ),
  'downloadFormat?': type('string').describe(
    'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
  ),
  'filters?': type(
    type({
      'column?': ReportApiColumnSpecSchema.describe(
        'Column to perform the filter on. This can be a DoubleClick Search column or a saved column.',
      ),
      'operator?': type('string').describe(
        'Operator to use in the filter. See the filter reference for a list of available operators.',
      ),
      'values?': type('unknown[]').describe(
        'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
    ),
  'includeDeletedEntities?': type('boolean').describe(
    'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
  ),
  'includeRemovedEntities?': type('boolean').describe(
    'Determines if removed entities should be included in the report. Defaults to `false`.',
  ),
  'maxRowsPerFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
  ),
  'orderBy?': type(
    type({
      'column?': ReportApiColumnSpecSchema.describe(
        'Column to perform the sort on. This can be a DoubleClick Search-defined column or a saved column.',
      ),
      'sortOrder?': type('string').describe(
        'The sort direction, which is either `ascending` or `descending`.',
      ),
    }),
  )
    .array()
    .describe(
      'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
    ),
  'reportScope?': type({
    'adGroupId?': type('string').describe('DS ad group ID.'),
    'adId?': type('string').describe('DS ad ID.'),
    'advertiserId?': type('string').describe('DS advertiser ID.'),
    'agencyId?': type('string').describe('DS agency ID.'),
    'campaignId?': type('string').describe('DS campaign ID.'),
    'engineAccountId?': type('string').describe('DS engine account ID.'),
    'keywordId?': type('string').describe('DS keyword ID.'),
  }).describe(
    'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
  ),
  'reportType?': type('string').describe(
    'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
  ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
  ),
  'startRow?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
  ),
  'statisticsCurrency?': type('string').describe(
    'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
  ),
  'timeRange?': type({
    'changedAttributesSinceTimestamp?': type('string').describe(
      'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
    ),
    'changedMetricsSinceTimestamp?': type('string').describe(
      'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
    ),
    'endDate?': type('string').describe('Inclusive date in YYYY-MM-DD format.'),
    'startDate?': type('string').describe('Inclusive date in YYYY-MM-DD format.'),
  }).describe(
    'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
  ),
  'verifySingleTimeZone?': type('boolean').describe(
    'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
  ),
}).describe('A request object used to create a DoubleClick Search report.')

export type ReportRequest = typeof ReportRequestSchema.infer

export const ReportRowSchema = type({
  '[string]': type('unknown').describe(
    'Indicates the columns that are represented in this row. That is, each key corresponds to a column with a non-empty cell in this row.',
  ),
}).describe('A row in a DoubleClick Search report.')

export type ReportRow = typeof ReportRowSchema.infer

export const ReportSchema = type({
  'files?': type(
    type({
      'byteCount?': type('string').describe('The size of this report file in bytes.'),
      'url?': type('string').describe('Use this url to download the report file.'),
    }),
  )
    .array()
    .describe(
      'Asynchronous report only. Contains a list of generated report files once the report has successfully completed.',
    ),
  'id?': type('string').describe('Asynchronous report only. Id of the report.'),
  'isReportReady?': type('boolean').describe(
    'Asynchronous report only. True if and only if the report has completed successfully and the report files are ready to be downloaded.',
  ),
  'kind?': type('string').describe(
    'Identifies this as a Report resource. Value: the fixed string `doubleclicksearch#report`.',
  ),
  'request?': ReportRequestSchema.describe(
    'The request that created the report. Optional fields not specified in the original request are filled with default values.',
  ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of report rows generated by the report, not including headers.',
  ),
  'rows?': type(ReportRowSchema)
    .array()
    .describe('Synchronous report only. Generated report rows.'),
  'statisticsCurrencyCode?': type('string').describe(
    'The currency code of all monetary values produced in the report, including values that are set by users (e.g., keyword bid settings) and metrics (e.g., cost and revenue). The currency code of a report is determined by the `statisticsCurrency` field of the report request.',
  ),
  'statisticsTimeZone?': type('string').describe(
    'If all statistics of the report are sourced from the same time zone, this would be it. Otherwise the field is unset.',
  ),
}).describe(
  'A DoubleClick Search report. This object contains the report request, some report metadata such as currency code, and the generated report rows or report files.',
)

export type Report = typeof ReportSchema.infer

export const SavedColumnSchema = type({
  'kind?': type('string').describe(
    'Identifies this as a SavedColumn resource. Value: the fixed string doubleclicksearch#savedColumn.',
  ),
  'savedColumnName?': type('string').describe('The name of the saved column.'),
  'type?': type('string').describe('The type of data this saved column will produce.'),
}).describe('A saved column')

export type SavedColumn = typeof SavedColumnSchema.infer

export const SavedColumnListSchema = type({
  'items?': type(SavedColumnSchema).array().describe('The saved columns being requested.'),
  'kind?': type('string').describe(
    'Identifies this as a SavedColumnList resource. Value: the fixed string doubleclicksearch#savedColumnList.',
  ),
}).describe(
  "A list of saved columns. Advertisers create saved columns to report on Floodlight activities, Google Analytics goals, or custom KPIs. To request reports with saved columns, you'll need the saved column names that are available from this list.",
)

export type SavedColumnList = typeof SavedColumnListSchema.infer

export const UpdateAvailabilityRequestSchema = type({
  'availabilities?': type(AvailabilitySchema)
    .array()
    .describe('The availabilities being requested.'),
}).describe('The request to update availability.')

export type UpdateAvailabilityRequest = typeof UpdateAvailabilityRequestSchema.infer

export const UpdateAvailabilityResponseSchema = type({
  'availabilities?': type(AvailabilitySchema)
    .array()
    .describe('The availabilities being returned.'),
}).describe('The response to a update availability request.')

export type UpdateAvailabilityResponse = typeof UpdateAvailabilityResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
    param: {
      '~standard': type({ agencyId: 'string', advertiserId: 'string', engineAccountId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        endDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        rowCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        startDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        startRow: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adGroupId?': 'string',
        'adId?': 'string',
        'campaignId?': 'string',
        'criterionId?': 'string',
        'customerId?': 'string',
      })['~standard'],
    },
    response: { '~standard': ConversionListSchema['~standard'] },
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingHandler =
  defineHandler({
    param: { '~standard': type({ agencyId: 'string', advertiserId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': IdMappingFileSchema['~standard'] },
  })

export const getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsHandler =
  defineHandler({
    param: { '~standard': type({ agencyId: 'string', advertiserId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': SavedColumnListSchema['~standard'] },
  })

export const putDoubleclicksearchV2ConversionHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConversionListSchema['~standard'] },
  response: { '~standard': ConversionListSchema['~standard'] },
})

export const postDoubleclicksearchV2ConversionHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConversionListSchema['~standard'] },
  response: { '~standard': ConversionListSchema['~standard'] },
})

export const postDoubleclicksearchV2ConversionUpdateAvailabilityHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateAvailabilityRequestSchema['~standard'] },
  response: { '~standard': UpdateAvailabilityResponseSchema['~standard'] },
})

export const getDoubleclicksearchV2CustomerCustomerIdConversionHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      endDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 20091101 & number.integer <= 99991231'),
      rowCount: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      startDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 20091101 & number.integer <= 99991231'),
      startRow: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'adGroupId?': 'string',
      'adId?': 'string',
      'advertiserId?': 'string',
      'agencyId?': 'string',
      'campaignId?': 'string',
      'criterionId?': 'string',
      'engineAccountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConversionListSchema['~standard'] },
})

export const postDoubleclicksearchV2ReportsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportRequestSchema['~standard'] },
  response: { '~standard': ReportSchema['~standard'] },
})

export const postDoubleclicksearchV2ReportsGenerateHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportRequestSchema['~standard'] },
  response: { '~standard': ReportSchema['~standard'] },
})

export const getDoubleclicksearchV2ReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReportSchema['~standard'] },
})

export const getDoubleclicksearchV2ReportsReportIdFilesReportFragmentHandler = defineHandler({
  param: {
    '~standard': type({
      reportId: 'string',
      reportFragment: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})
