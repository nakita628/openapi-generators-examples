import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterTargetsRouter = t.router({
  getActionRegisterTargets: t.procedure
    .input(
      type({
        TargetGroupArn: 'string',
        Targets: type(TargetDescriptionSchema).array(),
        Action: "'RegisterTargets'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterTargets: t.procedure
    .input(type({ Action: "'RegisterTargets'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
