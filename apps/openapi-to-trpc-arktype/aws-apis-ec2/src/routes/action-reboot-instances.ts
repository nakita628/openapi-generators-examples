import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionRebootInstancesRouter = t.router({
  getActionRebootInstances: t.procedure
    .input(
      type({
        InstanceId: type(type(InstanceIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'RebootInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootInstances: t.procedure
    .input(type({ Action: "'RebootInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
