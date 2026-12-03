import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateHostsRouter = t.router({
  getActionAllocateHosts: t.procedure
    .input(
      type({
        'AutoPlacement?': "'on' | 'off'",
        AvailabilityZone: 'string',
        'ClientToken?': 'string',
        'InstanceType?': 'string',
        'InstanceFamily?': 'string',
        Quantity: 'number.integer',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'HostRecovery?': "'on' | 'off'",
        'OutpostArn?': 'string',
        'HostMaintenance?': "'on' | 'off'",
        Action: "'AllocateHosts'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateHosts: t.procedure
    .input(type({ Action: "'AllocateHosts'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
