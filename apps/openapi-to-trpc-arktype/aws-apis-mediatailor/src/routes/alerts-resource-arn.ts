import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAlertsResponseSchema } from '../components'

const t = initTRPC.create()

export const alertsResourceArnRouter = t.router({
  getAlertsResourceArn: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        resourceArn: 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAlertsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
