import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AdsenseReportsGenerateResponseSchema, SavedReportsSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        startDate: 'string',
        endDate: 'string',
        'accountId?': 'string[]',
        'currency?': 'string',
        'dimension?': 'string[]',
        'filter?': 'string[]',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50000',
        'metric?': 'string[]',
        'sort?': 'string[]',
        'startIndex?': 'number.integer >= 0 & number.integer <= 5000',
        'useTimezoneReporting?': 'boolean',
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSaved: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'pageToken?': 'string',
      }),
    )
    .output(SavedReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSavedReportId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        savedReportId: 'string',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50000',
        'startIndex?': 'number.integer >= 0 & number.integer <= 5000',
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
