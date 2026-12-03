import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListQueuesResponseSchema, QueueTypeSchema } from '../components'

const t = initTRPC.create()

export const queuesSummaryRouter = t.router({
  getQueuesSummaryInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'queueTypes?': type(type(QueueTypeSchema).array()).and(type('unknown[] <= 2')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListQueuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
