import { t } from 'elysia'

export const AvailabilitySchema = t.Object(
  {
    advertiserId: t.Optional(t.String({ description: 'DS advertiser ID.' })),
    agencyId: t.Optional(t.String({ description: 'DS agency ID.' })),
    availabilityTimestamp: t.Optional(
      t.String({
        description: 'The time by which all conversions have been uploaded, in epoch millis UTC.',
      }),
    ),
    customerId: t.Optional(
      t.String({
        description: 'Customer ID of a client account in the new Search Ads 360 experience.',
      }),
    ),
    segmentationId: t.Optional(
      t.String({
        description:
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
      }),
    ),
    segmentationName: t.Optional(
      t.String({
        description:
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
      }),
    ),
    segmentationType: t.Optional(
      t.String({
        description:
          'The segmentation type that this availability is for (its default value is `FLOODLIGHT`).',
      }),
    ),
  },
  { description: 'A message containing availability data relevant to DoubleClick Search.' },
)

export const CustomDimensionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Custom dimension name.' })),
    value: t.Optional(t.String({ description: 'Custom dimension value.' })),
  },
  { description: 'A message containing the custom dimension.' },
)

export const CustomMetricSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Custom metric name.' })),
    value: t.Optional(t.Number({ format: 'double', description: 'Custom metric numeric value.' })),
  },
  { description: 'A message containing the custom metric.' },
)

export const ConversionSchema = t.Object(
  {
    adGroupId: t.Optional(t.String({ description: 'DS ad group ID.' })),
    adId: t.Optional(t.String({ description: 'DS ad ID.' })),
    advertiserId: t.Optional(t.String({ description: 'DS advertiser ID.' })),
    agencyId: t.Optional(t.String({ description: 'DS agency ID.' })),
    attributionModel: t.Optional(
      t.String({
        description:
          'Available to advertisers only after contacting DoubleClick Search customer support.',
      }),
    ),
    campaignId: t.Optional(t.String({ description: 'DS campaign ID.' })),
    channel: t.Optional(
      t.String({
        description:
          'Sales channel for the product. Acceptable values are: - "`local`": a physical store - "`online`": an online store ',
      }),
    ),
    clickId: t.Optional(t.String({ description: 'DS click ID for the conversion.' })),
    conversionId: t.Optional(
      t.String({
        description:
          "For offline conversions, advertisers provide this ID. Advertisers can specify any ID that is meaningful to them. Each conversion in a request must specify a unique ID, and the combination of ID and timestamp must be unique amongst all conversions within the advertiser. For online conversions, DS copies the `dsConversionId` or `floodlightOrderId` into this property depending on the advertiser's Floodlight instructions.",
      }),
    ),
    conversionModifiedTimestamp: t.Optional(
      t.String({
        description: 'The time at which the conversion was last modified, in epoch millis UTC.',
      }),
    ),
    conversionTimestamp: t.Optional(
      t.String({
        description: 'The time at which the conversion took place, in epoch millis UTC.',
      }),
    ),
    countMillis: t.Optional(
      t.String({
        description:
          'Available to advertisers only after contacting DoubleClick Search customer support.',
      }),
    ),
    criterionId: t.Optional(t.String({ description: 'DS criterion (keyword) ID.' })),
    currencyCode: t.Optional(
      t.String({
        description:
          "The currency code for the conversion's revenue. Should be in ISO 4217 alphabetic (3-char) format.",
      }),
    ),
    customDimension: t.Optional(
      t.Array(CustomDimensionSchema, {
        description:
          'Custom dimensions for the conversion, which can be used to filter data in a report.',
      }),
    ),
    customMetric: t.Optional(
      t.Array(CustomMetricSchema, { description: 'Custom metrics for the conversion.' }),
    ),
    customerId: t.Optional(
      t.String({
        description: 'Customer ID of a client account in the new Search Ads 360 experience.',
      }),
    ),
    deviceType: t.Optional(
      t.String({ description: 'The type of device on which the conversion occurred.' }),
    ),
    dsConversionId: t.Optional(
      t.String({ description: 'ID that DoubleClick Search generates for each conversion.' }),
    ),
    engineAccountId: t.Optional(t.String({ description: 'DS engine account ID.' })),
    floodlightOrderId: t.Optional(
      t.String({
        description: 'The Floodlight order ID provided by the advertiser for the conversion.',
      }),
    ),
    inventoryAccountId: t.Optional(
      t.String({
        description:
          'ID that DS generates and uses to uniquely identify the inventory account that contains the product.',
      }),
    ),
    productCountry: t.Optional(
      t.String({
        description:
          'The country registered for the Merchant Center feed that contains the product. Use an ISO 3166 code to specify a country.',
      }),
    ),
    productGroupId: t.Optional(t.String({ description: 'DS product group ID.' })),
    productId: t.Optional(t.String({ description: 'The product ID (SKU).' })),
    productLanguage: t.Optional(
      t.String({
        description:
          'The language registered for the Merchant Center feed that contains the product. Use an ISO 639 code to specify a language.',
      }),
    ),
    quantityMillis: t.Optional(
      t.String({ description: 'The quantity of this conversion, in millis.' }),
    ),
    revenueMicros: t.Optional(
      t.String({
        description:
          'The revenue amount of this `TRANSACTION` conversion, in micros (value multiplied by 1000000, no decimal). For example, to specify a revenue value of "10" enter "10000000" (10 million) in your request.',
      }),
    ),
    segmentationId: t.Optional(
      t.String({
        description:
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
      }),
    ),
    segmentationName: t.Optional(
      t.String({
        description:
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
      }),
    ),
    segmentationType: t.Optional(
      t.String({
        description: 'The segmentation type of this conversion (for example, `FLOODLIGHT`).',
      }),
    ),
    state: t.Optional(
      t.String({
        description:
          'The state of the conversion, that is, either `ACTIVE` or `REMOVED`. Note: state DELETED is deprecated.',
      }),
    ),
    storeId: t.Optional(
      t.String({
        description:
          'The ID of the local store for which the product was advertised. Applicable only when the channel is "`local`".',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the conversion, that is, either `ACTION` or `TRANSACTION`. An `ACTION` conversion is an action by the user that has no monetarily quantifiable value, while a `TRANSACTION` conversion is an action that does have a monetarily quantifiable value. Examples are email list signups (`ACTION`) versus ecommerce purchases (`TRANSACTION`).',
      }),
    ),
  },
  { description: 'A conversion containing data relevant to DoubleClick Search.' },
)

export const ConversionListSchema = t.Object(
  {
    conversion: t.Optional(
      t.Array(ConversionSchema, { description: 'The conversions being requested.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
      }),
    ),
  },
  { description: 'A list of conversions.' },
)

export const IdMappingFileSchema = t.Object(
  {},
  {
    description:
      'File returned to https://developers.google.com/search-ads/v2/reference/reports/getIdMappingFile.',
  },
)

export const ReportApiColumnSpecSchema = t.Object(
  {
    columnName: t.Optional(
      t.String({ description: 'Name of a DoubleClick Search column to include in the report.' }),
    ),
    customDimensionName: t.Optional(
      t.String({
        description:
          'Segments a report by a custom dimension. The report must be scoped to an advertiser or lower, and the custom dimension must already be set up in DoubleClick Search. The custom dimension name, which appears in DoubleClick Search, is case sensitive.\\ If used in a conversion report, returns the value of the specified custom dimension for the given conversion, if set. This column does not segment the conversion report.',
      }),
    ),
    customMetricName: t.Optional(
      t.String({
        description:
          'Name of a custom metric to include in the report. The report must be scoped to an advertiser or lower, and the custom metric must already be set up in DoubleClick Search. The custom metric name, which appears in DoubleClick Search, is case sensitive.',
      }),
    ),
    endDate: t.Optional(
      t.String({
        description:
          'Inclusive day in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `startDate`.',
      }),
    ),
    groupByColumn: t.Optional(
      t.Boolean({
        description:
          'Synchronous report only. Set to `true` to group by this column. Defaults to `false`.',
      }),
    ),
    headerText: t.Optional(
      t.String({
        description:
          'Text used to identify this column in the report output; defaults to `columnName` or `savedColumnName` when not specified. This can be used to prevent collisions between DoubleClick Search columns and saved columns with the same name.',
      }),
    ),
    platformSource: t.Optional(
      t.String({
        description:
          'The platform that is used to provide data for the custom dimension. Acceptable values are "floodlight".',
      }),
    ),
    productReportPerspective: t.Optional(
      t.String({
        description:
          'Returns metrics only for a specific type of product activity. Accepted values are: - "`sold`": returns metrics only for products that were sold - "`advertised`": returns metrics only for products that were advertised in a Shopping campaign, and that might or might not have been sold ',
      }),
    ),
    savedColumnName: t.Optional(
      t.String({
        description:
          'Name of a saved column to include in the report. The report must be scoped at advertiser or lower, and this saved column must already be created in the DoubleClick Search UI.',
      }),
    ),
    startDate: t.Optional(
      t.String({
        description:
          'Inclusive date in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `endDate`.',
      }),
    ),
  },
  { description: 'A request object used to create a DoubleClick Search report.' },
)

export const ReportRequestSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(ReportApiColumnSpecSchema, {
        description:
          'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
      }),
    ),
    downloadFormat: t.Optional(
      t.String({
        description:
          'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
      }),
    ),
    filters: t.Optional(
      t.Array(
        t.Object({
          column: t.Optional(ReportApiColumnSpecSchema),
          operator: t.Optional(
            t.String({
              description:
                'Operator to use in the filter. See the filter reference for a list of available operators.',
            }),
          ),
          values: t.Optional(
            t.Array(t.Unknown(), {
              description:
                'A list of values to filter the column value against.\\ The maximum number of filter values per request is 300.',
            }),
          ),
        }),
        {
          description:
            'A list of filters to be applied to the report.\\ The maximum number of filters per request is 300.',
        },
      ),
    ),
    includeDeletedEntities: t.Optional(
      t.Boolean({
        description:
          'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
      }),
    ),
    includeRemovedEntities: t.Optional(
      t.Boolean({
        description:
          'Determines if removed entities should be included in the report. Defaults to `false`.',
      }),
    ),
    maxRowsPerFile: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
      }),
    ),
    orderBy: t.Optional(
      t.Array(
        t.Object({
          column: t.Optional(ReportApiColumnSpecSchema),
          sortOrder: t.Optional(
            t.String({
              description: 'The sort direction, which is either `ascending` or `descending`.',
            }),
          ),
        }),
        {
          description:
            'Synchronous report only. A list of columns and directions defining sorting to be performed on the report rows.\\ The maximum number of orderings per request is 300.',
        },
      ),
    ),
    reportScope: t.Optional(
      t.Object(
        {
          adGroupId: t.Optional(t.String({ description: 'DS ad group ID.' })),
          adId: t.Optional(t.String({ description: 'DS ad ID.' })),
          advertiserId: t.Optional(t.String({ description: 'DS advertiser ID.' })),
          agencyId: t.Optional(t.String({ description: 'DS agency ID.' })),
          campaignId: t.Optional(t.String({ description: 'DS campaign ID.' })),
          engineAccountId: t.Optional(t.String({ description: 'DS engine account ID.' })),
          keywordId: t.Optional(t.String({ description: 'DS keyword ID.' })),
        },
        {
          description:
            'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
        },
      ),
    ),
    reportType: t.Optional(
      t.String({
        description:
          'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
      }),
    ),
    rowCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
      }),
    ),
    startRow: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
      }),
    ),
    statisticsCurrency: t.Optional(
      t.String({
        description:
          'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
      }),
    ),
    timeRange: t.Optional(
      t.Object(
        {
          changedAttributesSinceTimestamp: t.Optional(
            t.String({
              description:
                'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
            }),
          ),
          changedMetricsSinceTimestamp: t.Optional(
            t.String({
              description:
                'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
            }),
          ),
          endDate: t.Optional(t.String({ description: 'Inclusive date in YYYY-MM-DD format.' })),
          startDate: t.Optional(t.String({ description: 'Inclusive date in YYYY-MM-DD format.' })),
        },
        {
          description:
            'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
        },
      ),
    ),
    verifySingleTimeZone: t.Optional(
      t.Boolean({
        description:
          'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
      }),
    ),
  },
  { description: 'A request object used to create a DoubleClick Search report.' },
)

export const ReportRowSchema = t.Record(t.String(), t.Unknown(), {
  description: 'A row in a DoubleClick Search report.',
})

export const ReportSchema = t.Object(
  {
    files: t.Optional(
      t.Array(
        t.Object({
          byteCount: t.Optional(
            t.String({ description: 'The size of this report file in bytes.' }),
          ),
          url: t.Optional(t.String({ description: 'Use this url to download the report file.' })),
        }),
        {
          description:
            'Asynchronous report only. Contains a list of generated report files once the report has successfully completed.',
        },
      ),
    ),
    id: t.Optional(t.String({ description: 'Asynchronous report only. Id of the report.' })),
    isReportReady: t.Optional(
      t.Boolean({
        description:
          'Asynchronous report only. True if and only if the report has completed successfully and the report files are ready to be downloaded.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies this as a Report resource. Value: the fixed string `doubleclicksearch#report`.',
      }),
    ),
    request: t.Optional(ReportRequestSchema),
    rowCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of report rows generated by the report, not including headers.',
      }),
    ),
    rows: t.Optional(
      t.Array(ReportRowSchema, { description: 'Synchronous report only. Generated report rows.' }),
    ),
    statisticsCurrencyCode: t.Optional(
      t.String({
        description:
          'The currency code of all monetary values produced in the report, including values that are set by users (e.g., keyword bid settings) and metrics (e.g., cost and revenue). The currency code of a report is determined by the `statisticsCurrency` field of the report request.',
      }),
    ),
    statisticsTimeZone: t.Optional(
      t.String({
        description:
          'If all statistics of the report are sourced from the same time zone, this would be it. Otherwise the field is unset.',
      }),
    ),
  },
  {
    description:
      'A DoubleClick Search report. This object contains the report request, some report metadata such as currency code, and the generated report rows or report files.',
  },
)

export const SavedColumnSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies this as a SavedColumn resource. Value: the fixed string doubleclicksearch#savedColumn.',
      }),
    ),
    savedColumnName: t.Optional(t.String({ description: 'The name of the saved column.' })),
    type: t.Optional(t.String({ description: 'The type of data this saved column will produce.' })),
  },
  { description: 'A saved column' },
)

export const SavedColumnListSchema = t.Object(
  {
    items: t.Optional(
      t.Array(SavedColumnSchema, { description: 'The saved columns being requested.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies this as a SavedColumnList resource. Value: the fixed string doubleclicksearch#savedColumnList.',
      }),
    ),
  },
  {
    description:
      "A list of saved columns. Advertisers create saved columns to report on Floodlight activities, Google Analytics goals, or custom KPIs. To request reports with saved columns, you'll need the saved column names that are available from this list.",
  },
)

export const UpdateAvailabilityRequestSchema = t.Object(
  {
    availabilities: t.Optional(
      t.Array(AvailabilitySchema, { description: 'The availabilities being requested.' }),
    ),
  },
  { description: 'The request to update availability.' },
)

export const UpdateAvailabilityResponseSchema = t.Object(
  {
    availabilities: t.Optional(
      t.Array(AvailabilitySchema, { description: 'The availabilities being returned.' }),
    ),
  },
  { description: 'The response to a update availability request.' },
)
