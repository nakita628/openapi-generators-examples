import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStopActivityStreamRouter = t.router({
  getActionStopActivityStream: t.procedure
    .input(
      type({
        ResourceArn: 'string',
        'ApplyImmediately?': 'boolean',
        Action: "'StopActivityStream'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopActivityStream: t.procedure
    .input(type({ Action: "'StopActivityStream'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
