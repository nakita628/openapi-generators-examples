import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AlarmNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableAlarmActionsRouter = t.router({
  getActionDisableAlarmActions: t.procedure
    .input(
      type({
        AlarmNames: type(type(AlarmNameSchema).array()).and(type('unknown[] <= 100')),
        Action: "'DisableAlarmActions'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAlarmActions: t.procedure
    .input(type({ Action: "'DisableAlarmActions'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
