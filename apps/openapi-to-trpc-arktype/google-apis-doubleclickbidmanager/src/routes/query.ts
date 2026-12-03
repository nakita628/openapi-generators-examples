import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ParametersSchema,
  QueryMetadataSchema,
  QueryScheduleSchema,
  QuerySchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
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
        'asynchronous?': 'boolean',
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "doubleclickbidmanager#query".',
        ),
        'metadata?': QueryMetadataSchema.describe('Query metadata.'),
        'params?': ParametersSchema.describe('Query parameters.'),
        'queryId?': type('string').describe('Query ID.'),
        'reportDataEndTimeMs?': type('string').describe(
          'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
        ),
        'reportDataStartTimeMs?': type('string').describe(
          'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
        ),
        'schedule?': QueryScheduleSchema.describe(
          'Information on how often and when to run a query.',
        ),
        'timezoneCode?': type('string').describe(
          'Canonical timezone code for report data time. Defaults to America/New_York.',
        ),
      }),
    )
    .output(QuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueryId: t.procedure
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
        queryId: 'string',
      }),
    )
    .output(QuerySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryQueryId: t.procedure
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
        queryId: 'string',
        'asynchronous?': 'boolean',
        'dataRange?': type
          .enumerated(
            'CUSTOM_DATES',
            'CURRENT_DAY',
            'PREVIOUS_DAY',
            'WEEK_TO_DATE',
            'MONTH_TO_DATE',
            'QUARTER_TO_DATE',
            'YEAR_TO_DATE',
            'PREVIOUS_WEEK',
            'PREVIOUS_HALF_MONTH',
            'PREVIOUS_MONTH',
            'PREVIOUS_QUARTER',
            'PREVIOUS_YEAR',
            'LAST_7_DAYS',
            'LAST_30_DAYS',
            'LAST_90_DAYS',
            'LAST_365_DAYS',
            'ALL_TIME',
            'LAST_14_DAYS',
            'TYPE_NOT_SUPPORTED',
            'LAST_60_DAYS',
          )
          .describe('Report data range used to generate the report.'),
        'reportDataEndTimeMs?': type('string').describe(
          'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
        ),
        'reportDataStartTimeMs?': type('string').describe(
          'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
        ),
        'timezoneCode?': type('string').describe(
          'Canonical timezone code for report data time. Defaults to America/New_York.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryQueryId: t.procedure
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
        queryId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
