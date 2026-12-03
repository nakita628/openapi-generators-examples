import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCustomerGatewayRouter = t.router({
  getActionDeleteCustomerGateway: t.procedure
    .input(
      type({
        CustomerGatewayId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteCustomerGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomerGateway: t.procedure
    .input(type({ Action: "'DeleteCustomerGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
