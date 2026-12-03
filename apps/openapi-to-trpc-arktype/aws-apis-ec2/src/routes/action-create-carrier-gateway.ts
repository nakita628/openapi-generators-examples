import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCarrierGatewayRouter = t.router({
  getActionCreateCarrierGateway: t.procedure
    .input(
      type({
        VpcId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        Action: "'CreateCarrierGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCarrierGateway: t.procedure
    .input(type({ Action: "'CreateCarrierGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
