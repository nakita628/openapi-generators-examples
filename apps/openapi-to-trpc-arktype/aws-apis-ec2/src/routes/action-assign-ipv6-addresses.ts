import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignIpv6AddressesRouter = t.router({
  getActionAssignIpv6Addresses: t.procedure
    .input(
      type({
        'Ipv6AddressCount?': 'number.integer',
        'Ipv6Addresses?': type(type(StringSchema).and('unknown')).array(),
        'Ipv6PrefixCount?': 'number.integer',
        'Ipv6Prefix?': type(type(StringSchema).and('unknown')).array(),
        NetworkInterfaceId: 'string',
        Action: "'AssignIpv6Addresses'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignIpv6Addresses: t.procedure
    .input(type({ Action: "'AssignIpv6Addresses'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
