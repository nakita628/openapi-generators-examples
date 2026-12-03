import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkAclRouter = t.router({
  getActionCreateNetworkAcl: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateNetworkAcl'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkAcl: t.procedure
    .input(type({ Action: "'CreateNetworkAcl'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
