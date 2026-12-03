import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionSubscribeRouter = t.router({
  getActionSubscribe: t.procedure
    .input(
      type({
        TopicArn: 'string',
        Protocol: 'string',
        'Endpoint?': 'string',
        'Attributes?': type({ '[string]': AttributeValueSchema }),
        'ReturnSubscriptionArn?': 'boolean',
        Action: "'Subscribe'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSubscribe: t.procedure
    .input(type({ Action: "'Subscribe'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
