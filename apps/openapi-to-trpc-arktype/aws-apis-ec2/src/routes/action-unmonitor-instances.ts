import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionUnmonitorInstancesRouter = t.router({
  getActionUnmonitorInstances: t.procedure
    .input(
      type({
        InstanceId: type(type(InstanceIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'UnmonitorInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnmonitorInstances: t.procedure
    .input(type({ Action: "'UnmonitorInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
