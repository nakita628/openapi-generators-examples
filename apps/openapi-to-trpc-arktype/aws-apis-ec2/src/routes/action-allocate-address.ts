import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateAddressRouter = t.router({
  getActionAllocateAddress: t.procedure
    .input(
      type({
        'Domain?': "'vpc' | 'standard'",
        'Address?': 'string',
        'PublicIpv4Pool?': 'string',
        'NetworkBorderGroup?': 'string',
        'CustomerOwnedIpv4Pool?': 'string',
        'DryRun?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'AllocateAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateAddress: t.procedure
    .input(type({ Action: "'AllocateAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
