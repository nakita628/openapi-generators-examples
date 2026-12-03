import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PerformanceReportListSchema } from '../components'

const t = initTRPC.create()

export const performancereportRouter = t.router({
  getPerformancereport: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        endDateTime: 'string',
        startDateTime: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'pageToken?': 'string',
      }),
    )
    .output(PerformanceReportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
