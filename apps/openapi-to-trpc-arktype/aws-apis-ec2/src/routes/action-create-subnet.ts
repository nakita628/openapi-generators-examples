import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSubnetRouter = t.router({
  getActionCreateSubnet: t.procedure
    .input(
      type({
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'AvailabilityZone?': 'string',
        'AvailabilityZoneId?': 'string',
        'CidrBlock?': 'string',
        'Ipv6CidrBlock?': 'string',
        'OutpostArn?': 'string',
        VpcId: 'string',
        'DryRun?': 'boolean',
        'Ipv6Native?': 'boolean',
        Action: "'CreateSubnet'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSubnet: t.procedure
    .input(type({ Action: "'CreateSubnet'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
