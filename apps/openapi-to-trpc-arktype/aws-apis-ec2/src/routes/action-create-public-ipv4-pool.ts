import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePublicIpv4PoolRouter = t.router({
  getActionCreatePublicIpv4Pool: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreatePublicIpv4Pool'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePublicIpv4Pool: t.procedure
    .input(type({ Action: "'CreatePublicIpv4Pool'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
