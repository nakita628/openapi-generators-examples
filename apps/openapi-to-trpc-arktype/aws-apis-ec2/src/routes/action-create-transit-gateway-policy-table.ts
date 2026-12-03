import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayPolicyTableRouter = t.router({
  getActionCreateTransitGatewayPolicyTable: t.procedure
    .input(
      type({
        TransitGatewayId: 'string',
        'TagSpecifications?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayPolicyTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayPolicyTable: t.procedure
    .input(type({ Action: "'CreateTransitGatewayPolicyTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
