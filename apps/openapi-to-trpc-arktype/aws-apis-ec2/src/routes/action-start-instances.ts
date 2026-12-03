import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionStartInstancesRouter = t.router({
  getActionStartInstances: t.procedure
    .input(
      type({
        InstanceId: type(type(InstanceIdSchema).and('unknown')).array(),
        'AdditionalInfo?': 'string',
        'DryRun?': 'boolean',
        Action: "'StartInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartInstances: t.procedure
    .input(type({ Action: "'StartInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
