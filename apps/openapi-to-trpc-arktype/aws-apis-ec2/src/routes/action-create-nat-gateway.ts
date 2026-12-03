import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationIdSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNatGatewayRouter = t.router({
  getActionCreateNatGateway: t.procedure
    .input(
      type({
        'AllocationId?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        SubnetId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ConnectivityType?': "'private' | 'public'",
        'PrivateIpAddress?': 'string',
        'SecondaryAllocationId?': type(type(AllocationIdSchema).and('unknown')).array(),
        'SecondaryPrivateIpAddress?': type(type(StringSchema).and('unknown')).array(),
        'SecondaryPrivateIpAddressCount?': 'number.integer >= 1 & number.integer <= 7',
        Action: "'CreateNatGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNatGateway: t.procedure
    .input(type({ Action: "'CreateNatGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
