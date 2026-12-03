import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyHostsRouter = t.router({
  getActionModifyHosts: t.procedure
    .input(
      type({
        'AutoPlacement?': "'on' | 'off'",
        HostId: type(type(DedicatedHostIdSchema).and('unknown')).array(),
        'HostRecovery?': "'on' | 'off'",
        'InstanceType?': 'string',
        'InstanceFamily?': 'string',
        'HostMaintenance?': "'on' | 'off'",
        Action: "'ModifyHosts'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyHosts: t.procedure
    .input(type({ Action: "'ModifyHosts'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
