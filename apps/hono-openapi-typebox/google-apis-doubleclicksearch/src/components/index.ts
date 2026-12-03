import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AvailabilitySchema = Type.Object(
  {
    advertiserId: Type.Optional(Type.String({ description: 'DS advertiser ID.' })),
    agencyId: Type.Optional(Type.String({ description: 'DS agency ID.' })),
    availabilityTimestamp: Type.Optional(
      Type.String({
        description: 'The time by which all conversions have been uploaded, in epoch millis UTC.',
      }),
    ),
    customerId: Type.Optional(
      Type.String({
        description: 'Customer ID of a client account in the new Search Ads 360 experience.',
      }),
    ),
    segmentationId: Type.Optional(
      Type.String({
        description:
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
      }),
    ),
    segmentationName: Type.Optional(
      Type.String({
        description:
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
      }),
    ),
    segmentationType: Type.Optional(
      Type.String({
        description:
          'The segmentation type that this availability is for (its default value is `FLOODLIGHT`).',
      }),
    ),
  },
  {
    ref: 'Availability',
    description: 'A message containing availability data relevant to DoubleClick Search.',
  },
)

export type Availability = Static<typeof AvailabilitySchema>

export const CustomDimensionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Custom dimension name.' })),
    value: Type.Optional(Type.String({ description: 'Custom dimension value.' })),
  },
  { ref: 'CustomDimension', description: 'A message containing the custom dimension.' },
)

export type CustomDimension = Static<typeof CustomDimensionSchema>

export const CustomMetricSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Custom metric name.' })),
    value: Type.Optional(Type.Number({ description: 'Custom metric numeric value.' })),
  },
  { ref: 'CustomMetric', description: 'A message containing the custom metric.' },
)

export type CustomMetric = Static<typeof CustomMetricSchema>

export const ConversionSchema = Type.Object(
  {
    adGroupId: Type.Optional(Type.String({ description: 'DS ad group ID.' })),
    adId: Type.Optional(Type.String({ description: 'DS ad ID.' })),
    advertiserId: Type.Optional(Type.String({ description: 'DS advertiser ID.' })),
    agencyId: Type.Optional(Type.String({ description: 'DS agency ID.' })),
    attributionModel: Type.Optional(
      Type.String({
        description:
          'Available to advertisers only after contacting DoubleClick Search customer support.',
      }),
    ),
    campaignId: Type.Optional(Type.String({ description: 'DS campaign ID.' })),
    channel: Type.Optional(
      Type.String({
        description:
          'Sales channel for the product. Acceptable values are: - "`local`": a physical store - "`online`": an online store ',
      }),
    ),
    clickId: Type.Optional(Type.String({ description: 'DS click ID for the conversion.' })),
    conversionId: Type.Optional(
      Type.String({
        description:
          "For offline conversions, advertisers provide this ID. Advertisers can specify any ID that is meaningful to them. Each conversion in a request must specify a unique ID, and the combination of ID and timestamp must be unique amongst all conversions within the advertiser. For online conversions, DS copies the `dsConversionId` or `floodlightOrderId` into this property depending on the advertiser's Floodlight instructions.",
      }),
    ),
    conversionModifiedTimestamp: Type.Optional(
      Type.String({
        description: 'The time at which the conversion was last modified, in epoch millis UTC.',
      }),
    ),
    conversionTimestamp: Type.Optional(
      Type.String({
        description: 'The time at which the conversion took place, in epoch millis UTC.',
      }),
    ),
    countMillis: Type.Optional(
      Type.String({
        description:
          'Available to advertisers only after contacting DoubleClick Search customer support.',
      }),
    ),
    criterionId: Type.Optional(Type.String({ description: 'DS criterion (keyword) ID.' })),
    currencyCode: Type.Optional(
      Type.String({
        description:
          "The currency code for the conversion's revenue. Should be in ISO 4217 alphabetic (3-char) format.",
      }),
    ),
    customDimension: Type.Optional(
      Type.Array(CustomDimensionSchema, {
        description:
          'Custom dimensions for the conversion, which can be used to filter data in a report.',
      }),
    ),
    customMetric: Type.Optional(
      Type.Array(CustomMetricSchema, { description: 'Custom metrics for the conversion.' }),
    ),
    customerId: Type.Optional(
      Type.String({
        description: 'Customer ID of a client account in the new Search Ads 360 experience.',
      }),
    ),
    deviceType: Type.Optional(
      Type.String({ description: 'The type of device on which the conversion occurred.' }),
    ),
    dsConversionId: Type.Optional(
      Type.String({ description: 'ID that DoubleClick Search generates for each conversion.' }),
    ),
    engineAccountId: Type.Optional(Type.String({ description: 'DS engine account ID.' })),
    floodlightOrderId: Type.Optional(
      Type.String({
        description: 'The Floodlight order ID provided by the advertiser for the conversion.',
      }),
    ),
    inventoryAccountId: Type.Optional(
      Type.String({
        description:
          'ID that DS generates and uses to uniquely identify the inventory account that contains the product.',
      }),
    ),
    productCountry: Type.Optional(
      Type.String({
        description:
          'The country registered for the Merchant Center feed that contains the product. Use an ISO 3166 code to specify a country.',
      }),
    ),
    productGroupId: Type.Optional(Type.String({ description: 'DS product group ID.' })),
    productId: Type.Optional(Type.String({ description: 'The product ID (SKU).' })),
    productLanguage: Type.Optional(
      Type.String({
        description:
          'The language registered for the Merchant Center feed that contains the product. Use an ISO 639 code to specify a language.',
      }),
    ),
    quantityMillis: Type.Optional(
      Type.String({ description: 'The quantity of this conversion, in millis.' }),
    ),
    revenueMicros: Type.Optional(
      Type.String({
        description:
          'The revenue amount of this `TRANSACTION` conversion, in micros (value multiplied by 1000000, no decimal). For example, to specify a revenue value of "10" enter "10000000" (10 million) in your request.',
      }),
    ),
    segmentationId: Type.Optional(
      Type.String({
        description:
          'The numeric segmentation identifier (for example, DoubleClick Search Floodlight activity ID).',
      }),
    ),
    segmentationName: Type.Optional(
      Type.String({
        description:
          'The friendly segmentation identifier (for example, DoubleClick Search Floodlight activity name).',
      }),
    ),
    segmentationType: Type.Optional(
      Type.String({
        description: 'The segmentation type of this conversion (for example, `FLOODLIGHT`).',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'The state of the conversion, that is, either `ACTIVE` or `REMOVED`. Note: state DELETED is deprecated.',
      }),
    ),
    storeId: Type.Optional(
      Type.String({
        description:
          'The ID of the local store for which the product was advertised. Applicable only when the channel is "`local`".',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the conversion, that is, either `ACTION` or `TRANSACTION`. An `ACTION` conversion is an action by the user that has no monetarily quantifiable value, while a `TRANSACTION` conversion is an action that does have a monetarily quantifiable value. Examples are email list signups (`ACTION`) versus ecommerce purchases (`TRANSACTION`).',
      }),
    ),
  },
  {
    ref: 'Conversion',
    description: 'A conversion containing data relevant to DoubleClick Search.',
  },
)

export type Conversion = Static<typeof ConversionSchema>

export const ConversionListSchema = Type.Object(
  {
    conversion: Type.Optional(
      Type.Array(ConversionSchema, { description: 'The conversions being requested.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
      }),
    ),
  },
  { ref: 'ConversionList', description: 'A list of conversions.' },
)

export type ConversionList = Static<typeof ConversionListSchema>

export const IdMappingFileSchema = Type.Object(
  {},
  {
    ref: 'IdMappingFile',
    description:
      'File returned to https://developers.google.com/search-ads/v2/reference/reports/getIdMappingFile.',
  },
)

export type IdMappingFile = Static<typeof IdMappingFileSchema>

export const ReportApiColumnSpecSchema = Type.Object(
  {
    columnName: Type.Optional(
      Type.String({ description: 'Name of a DoubleClick Search column to include in the report.' }),
    ),
    customDimensionName: Type.Optional(
      Type.String({
        description:
          'Segments a report by a custom dimension. The report must be scoped to an advertiser or lower, and the custom dimension must already be set up in DoubleClick Search. The custom dimension name, which appears in DoubleClick Search, is case sensitive.\\ If used in a conversion report, returns the value of the specified custom dimension for the given conversion, if set. This column does not segment the conversion report.',
      }),
    ),
    customMetricName: Type.Optional(
      Type.String({
        description:
          'Name of a custom metric to include in the report. The report must be scoped to an advertiser or lower, and the custom metric must already be set up in DoubleClick Search. The custom metric name, which appears in DoubleClick Search, is case sensitive.',
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        description:
          'Inclusive day in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `startDate`.',
      }),
    ),
    groupByColumn: Type.Optional(
      Type.Boolean({
        description:
          'Synchronous report only. Set to `true` to group by this column. Defaults to `false`.',
      }),
    ),
    headerText: Type.Optional(
      Type.String({
        description:
          'Text used to identify this column in the report output; defaults to `columnName` or `savedColumnName` when not specified. This can be used to prevent collisions between DoubleClick Search columns and saved columns with the same name.',
      }),
    ),
    platformSource: Type.Optional(
      Type.String({
        description:
          'The platform that is used to provide data for the custom dimension. Acceptable values are "floodlight".',
      }),
    ),
    productReportPerspective: Type.Optional(
      Type.String({
        description:
          'Returns metrics only for a specific type of product activity. Accepted values are: - "`sold`": returns metrics only for products that were sold - "`advertised`": returns metrics only for products that were advertised in a Shopping campaign, and that might or might not have been sold ',
      }),
    ),
    savedColumnName: Type.Optional(
      Type.String({
        description:
          'Name of a saved column to include in the report. The report must be scoped at advertiser or lower, and this saved column must already be created in the DoubleClick Search UI.',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          'Inclusive date in YYYY-MM-DD format. When provided, this overrides the overall time range of the report for this column only. Must be provided together with `endDate`.',
      }),
    ),
  },
  {
    ref: 'ReportApiColumnSpec',
    description: 'A request object used to create a DoubleClick Search report.',
  },
)

export type ReportApiColumnSpec = Static<typeof ReportApiColumnSpecSchema>

export const ReportRequestSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(ReportApiColumnSpecSchema, {
        description:
          'The columns to include in the report. This includes both DoubleClick Search columns and saved columns. For DoubleClick Search columns, only the `columnName` parameter is required. For saved columns only the `savedColumnName` parameter is required. Both `columnName` and `savedColumnName` cannot be set in the same stanza.\\ The maximum number of columns per request is 300.',
      }),
    ),
    downloadFormat: Type.Optional(
      Type.String({
        description:
          'Format that the report should be returned in. Currently `csv` or `tsv` is supported.',
      }),
    ),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(ReportApiColumnSpecSchema),
          operator: Type.Optional(
            Type.String({
              description:
                'Operator to use in the filter. See the filter reference for a list of available operators.',
            }),
          ),
          values: Type.Optional(
            Type.Array(Type.Any(), {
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
    includeDeletedEntities: Type.Optional(
      Type.Boolean({
        description:
          'Determines if removed entities should be included in the report. Defaults to `false`. Deprecated, please use `includeRemovedEntities` instead.',
      }),
    ),
    includeRemovedEntities: Type.Optional(
      Type.Boolean({
        description:
          'Determines if removed entities should be included in the report. Defaults to `false`.',
      }),
    ),
    maxRowsPerFile: Type.Optional(
      Type.Integer({
        description:
          'Asynchronous report only. The maximum number of rows per report file. A large report is split into many files based on this field. Acceptable values are `1000000` to `100000000`, inclusive.',
      }),
    ),
    orderBy: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(ReportApiColumnSpecSchema),
          sortOrder: Type.Optional(
            Type.String({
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
    reportScope: Type.Optional(
      Type.Object(
        {
          adGroupId: Type.Optional(Type.String({ description: 'DS ad group ID.' })),
          adId: Type.Optional(Type.String({ description: 'DS ad ID.' })),
          advertiserId: Type.Optional(Type.String({ description: 'DS advertiser ID.' })),
          agencyId: Type.Optional(Type.String({ description: 'DS agency ID.' })),
          campaignId: Type.Optional(Type.String({ description: 'DS campaign ID.' })),
          engineAccountId: Type.Optional(Type.String({ description: 'DS engine account ID.' })),
          keywordId: Type.Optional(Type.String({ description: 'DS keyword ID.' })),
        },
        {
          description:
            'The reportScope is a set of IDs that are used to determine which subset of entities will be returned in the report. The full lineage of IDs from the lowest scoped level desired up through agency is required.',
        },
      ),
    ),
    reportType: Type.Optional(
      Type.String({
        description:
          'Determines the type of rows that are returned in the report. For example, if you specify `reportType: keyword`, each row in the report will contain data about a keyword. See the [Types of Reports](/search-ads/v2/report-types/) reference for the columns that are available for each type.',
      }),
    ),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          'Synchronous report only. The maximum number of rows to return; additional rows are dropped. Acceptable values are `0` to `10000`, inclusive. Defaults to `10000`.',
      }),
    ),
    startRow: Type.Optional(
      Type.Integer({
        description:
          'Synchronous report only. Zero-based index of the first row to return. Acceptable values are `0` to `50000`, inclusive. Defaults to `0`.',
      }),
    ),
    statisticsCurrency: Type.Optional(
      Type.String({
        description:
          'Specifies the currency in which monetary will be returned. Possible values are: `usd`, `agency` (valid if the report is scoped to agency or lower), `advertiser` (valid if the report is scoped to * advertiser or lower), or `account` (valid if the report is scoped to engine account or lower).',
      }),
    ),
    timeRange: Type.Optional(
      Type.Object(
        {
          changedAttributesSinceTimestamp: Type.Optional(
            Type.String({
              description:
                'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed attribute reports work.',
            }),
          ),
          changedMetricsSinceTimestamp: Type.Optional(
            Type.String({
              description:
                'Inclusive UTC timestamp in RFC format, e.g., `2013-07-16T10:16:23.555Z`. See additional references on how changed metrics reports work.',
            }),
          ),
          endDate: Type.Optional(
            Type.String({ description: 'Inclusive date in YYYY-MM-DD format.' }),
          ),
          startDate: Type.Optional(
            Type.String({ description: 'Inclusive date in YYYY-MM-DD format.' }),
          ),
        },
        {
          description:
            'If metrics are requested in a report, this argument will be used to restrict the metrics to a specific time range.',
        },
      ),
    ),
    verifySingleTimeZone: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, the report would only be created if all the requested stat data are sourced from a single timezone. Defaults to `false`.',
      }),
    ),
  },
  {
    ref: 'ReportRequest',
    description: 'A request object used to create a DoubleClick Search report.',
  },
)

export type ReportRequest = Static<typeof ReportRequestSchema>

export const ReportRowSchema = Type.Record(
  Type.String(),
  Type.Any({
    description:
      'Indicates the columns that are represented in this row. That is, each key corresponds to a column with a non-empty cell in this row.',
  }),
  { ref: 'ReportRow', description: 'A row in a DoubleClick Search report.' },
)

export type ReportRow = Static<typeof ReportRowSchema>

export const ReportSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(
        Type.Object({
          byteCount: Type.Optional(
            Type.String({ description: 'The size of this report file in bytes.' }),
          ),
          url: Type.Optional(
            Type.String({ description: 'Use this url to download the report file.' }),
          ),
        }),
        {
          description:
            'Asynchronous report only. Contains a list of generated report files once the report has successfully completed.',
        },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'Asynchronous report only. Id of the report.' })),
    isReportReady: Type.Optional(
      Type.Boolean({
        description:
          'Asynchronous report only. True if and only if the report has completed successfully and the report files are ready to be downloaded.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a Report resource. Value: the fixed string `doubleclicksearch#report`.',
      }),
    ),
    request: Type.Optional(ReportRequestSchema),
    rowCount: Type.Optional(
      Type.Integer({
        description: 'The number of report rows generated by the report, not including headers.',
      }),
    ),
    rows: Type.Optional(
      Type.Array(ReportRowSchema, {
        description: 'Synchronous report only. Generated report rows.',
      }),
    ),
    statisticsCurrencyCode: Type.Optional(
      Type.String({
        description:
          'The currency code of all monetary values produced in the report, including values that are set by users (e.g., keyword bid settings) and metrics (e.g., cost and revenue). The currency code of a report is determined by the `statisticsCurrency` field of the report request.',
      }),
    ),
    statisticsTimeZone: Type.Optional(
      Type.String({
        description:
          'If all statistics of the report are sourced from the same time zone, this would be it. Otherwise the field is unset.',
      }),
    ),
  },
  {
    ref: 'Report',
    description:
      'A DoubleClick Search report. This object contains the report request, some report metadata such as currency code, and the generated report rows or report files.',
  },
)

export type Report = Static<typeof ReportSchema>

export const SavedColumnSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a SavedColumn resource. Value: the fixed string doubleclicksearch#savedColumn.',
      }),
    ),
    savedColumnName: Type.Optional(Type.String({ description: 'The name of the saved column.' })),
    type: Type.Optional(
      Type.String({ description: 'The type of data this saved column will produce.' }),
    ),
  },
  { ref: 'SavedColumn', description: 'A saved column' },
)

export type SavedColumn = Static<typeof SavedColumnSchema>

export const SavedColumnListSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(SavedColumnSchema, { description: 'The saved columns being requested.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a SavedColumnList resource. Value: the fixed string doubleclicksearch#savedColumnList.',
      }),
    ),
  },
  {
    ref: 'SavedColumnList',
    description:
      "A list of saved columns. Advertisers create saved columns to report on Floodlight activities, Google Analytics goals, or custom KPIs. To request reports with saved columns, you'll need the saved column names that are available from this list.",
  },
)

export type SavedColumnList = Static<typeof SavedColumnListSchema>

export const UpdateAvailabilityRequestSchema = Type.Object(
  {
    availabilities: Type.Optional(
      Type.Array(AvailabilitySchema, { description: 'The availabilities being requested.' }),
    ),
  },
  { ref: 'UpdateAvailabilityRequest', description: 'The request to update availability.' },
)

export type UpdateAvailabilityRequest = Static<typeof UpdateAvailabilityRequestSchema>

export const UpdateAvailabilityResponseSchema = Type.Object(
  {
    availabilities: Type.Optional(
      Type.Array(AvailabilitySchema, { description: 'The availabilities being returned.' }),
    ),
  },
  {
    ref: 'UpdateAvailabilityResponse',
    description: 'The response to a update availability request.',
  },
)

export type UpdateAvailabilityResponse = Static<typeof UpdateAvailabilityResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
