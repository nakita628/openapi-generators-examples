import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListQueuesRouter = t.router({
  getActionListQueues: t.procedure
    .input(
      type({
        'QueueNamePrefix?': 'string',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer',
        Action: "'ListQueues'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListQueues: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListQueues'",
        Version: "'2012-11-05'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
