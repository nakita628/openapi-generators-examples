import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  PrivateIpAddressSpecificationSchema,
  SecurityGroupIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInterfaceRouter = t.router({
  getActionCreateNetworkInterface: t.procedure
    .input(
      type({
        'Description?': 'string',
        'DryRun?': 'boolean',
        'SecurityGroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
        'Ipv6AddressCount?': 'number.integer',
        'Ipv6Addresses?': type(type(InstanceIpv6AddressSchema).and('unknown')).array(),
        'PrivateIpAddress?': 'string',
        'PrivateIpAddresses?': type(
          type(PrivateIpAddressSpecificationSchema).and('unknown'),
        ).array(),
        'SecondaryPrivateIpAddressCount?': 'number.integer',
        'Ipv4Prefix?': type(type(Ipv4PrefixSpecificationRequestSchema).and('unknown')).array(),
        'Ipv4PrefixCount?': 'number.integer',
        'Ipv6Prefix?': type(type(Ipv6PrefixSpecificationRequestSchema).and('unknown')).array(),
        'Ipv6PrefixCount?': 'number.integer',
        'InterfaceType?': "'efa' | 'branch' | 'trunk'",
        SubnetId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        Action: "'CreateNetworkInterface'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInterface: t.procedure
    .input(type({ Action: "'CreateNetworkInterface'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
