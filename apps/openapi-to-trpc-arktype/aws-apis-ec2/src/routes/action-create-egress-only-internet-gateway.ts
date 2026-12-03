import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEgressOnlyInternetGatewayRouter = t.router({
  getActionCreateEgressOnlyInternetGateway: t.procedure
    .input(
      type({
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        VpcId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateEgressOnlyInternetGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEgressOnlyInternetGateway: t.procedure
    .input(type({ Action: "'CreateEgressOnlyInternetGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
