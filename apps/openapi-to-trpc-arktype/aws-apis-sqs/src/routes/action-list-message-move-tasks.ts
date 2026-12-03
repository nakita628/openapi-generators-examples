import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListMessageMoveTasksRouter = t.router({
  getActionListMessageMoveTasks: t.procedure
    .input(
      type({
        SourceArn: 'string',
        'MaxResults?': 'number.integer',
        Action: "'ListMessageMoveTasks'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMessageMoveTasks: t.procedure
    .input(type({ Action: "'ListMessageMoveTasks'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
