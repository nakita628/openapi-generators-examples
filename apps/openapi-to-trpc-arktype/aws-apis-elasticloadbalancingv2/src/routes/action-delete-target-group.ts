import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTargetGroupRouter = t.router({
  getActionDeleteTargetGroup: t.procedure
    .input(
      type({ TargetGroupArn: 'string', Action: "'DeleteTargetGroup'", Version: "'2015-12-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTargetGroup: t.procedure
    .input(type({ Action: "'DeleteTargetGroup'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
