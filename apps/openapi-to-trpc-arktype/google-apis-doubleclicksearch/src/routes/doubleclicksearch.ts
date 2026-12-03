import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AvailabilitySchema,
  ConversionListSchema,
  ConversionSchema,
  IdMappingFileSchema,
  ReportApiColumnSpecSchema,
  ReportSchema,
  SavedColumnListSchema,
  UpdateAvailabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const doubleclicksearchRouter = t.router({
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversion:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          agencyId: 'string',
          advertiserId: 'string',
          engineAccountId: 'string',
          endDate: 'number.integer >= 20091101 & number.integer <= 99991231',
          rowCount: 'number.integer >= 1 & number.integer <= 1000',
          startDate: 'number.integer >= 20091101 & number.integer <= 99991231',
          startRow: 'number.integer',
          'adGroupId?': 'string',
          'adId?': 'string',
          'campaignId?': 'string',
          'criterionId?': 'string',
          'customerId?': 'string',
        }),
      )
      .output(ConversionListSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmapping: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        agencyId: 'string',
        advertiserId: 'string',
      }),
    )
    .output(IdMappingFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        agencyId: 'string',
        advertiserId: 'string',
      }),
    )
    .output(SavedColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDoubleclicksearchV2Conversion: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'conversion?': type(ConversionSchema).array().describe('The conversions being requested.'),
        'kind?': type('string').describe(
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
        ),
      }),
    )
    .output(ConversionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2Conversion: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'conversion?': type(ConversionSchema).array().describe('The conversions being requested.'),
        'kind?': type('string').describe(
          'Identifies this as a ConversionList resource. Value: the fixed string doubleclicksearch#conversionList.',
        ),
      }),
    )
    .output(ConversionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2ConversionUpdateAvailability: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'availabilities?': type(AvailabilitySchema)
          .array()
          .describe('The availabilities being requested.'),
      }),
    )
    .output(UpdateAvailabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2CustomerCustomerIdConversion: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        endDate: 'number.integer >= 20091101 & number.integer <= 99991231',
        rowCount: 'number.integer >= 1 & number.integer <= 1000',
        startDate: 'number.integer >= 20091101 & number.integer <= 99991231',
        startRow: 'number.integer',
        'adGroupId?': 'string',
        'adId?': 'string',
        'advertiserId?': 'string',
        'agencyId?': 'string',
        'campaignId?': 'string',
        'criterionId?': 'string',
        'engineAccountId?': 'string',
      }),
    )
    .output(ConversionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2Reports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'maxRowsPerFile?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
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
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDoubleclicksearchV2ReportsGenerate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'maxRowsPerFile?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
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
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2ReportsReportId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        reportId: 'string',
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDoubleclicksearchV2ReportsReportIdFilesReportFragment: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        reportId: 'string',
        reportFragment: 'number.integer >= 0',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
