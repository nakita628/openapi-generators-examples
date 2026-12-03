import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterTargetsRouter = t.router({
  getActionDeregisterTargets: t.procedure
    .input(
      type({
        TargetGroupArn: 'string',
        Targets: type(TargetDescriptionSchema).array(),
        Action: "'DeregisterTargets'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterTargets: t.procedure
    .input(type({ Action: "'DeregisterTargets'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
