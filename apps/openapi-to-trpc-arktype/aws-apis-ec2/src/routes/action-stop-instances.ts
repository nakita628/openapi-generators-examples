import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionStopInstancesRouter = t.router({
  getActionStopInstances: t.procedure
    .input(
      type({
        InstanceId: type(type(InstanceIdSchema).and('unknown')).array(),
        'Hibernate?': 'boolean',
        'DryRun?': 'boolean',
        'Force?': 'boolean',
        Action: "'StopInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopInstances: t.procedure
    .input(type({ Action: "'StopInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
