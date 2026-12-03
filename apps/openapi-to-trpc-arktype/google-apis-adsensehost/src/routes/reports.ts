import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReportSchema } from '../components'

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
        'dimension?': 'string[]',
        'filter?': 'string[]',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50000',
        'metric?': 'string[]',
        'sort?': 'string[]',
        'startIndex?': 'number.integer >= 0 & number.integer <= 5000',
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
