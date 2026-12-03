import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStartMessageMoveTaskRouter = t.router({
  getActionStartMessageMoveTask: t.procedure
    .input(
      type({
        SourceArn: 'string',
        'DestinationArn?': 'string',
        'MaxNumberOfMessagesPerSecond?': 'number.integer',
        Action: "'StartMessageMoveTask'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMessageMoveTask: t.procedure
    .input(type({ Action: "'StartMessageMoveTask'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
