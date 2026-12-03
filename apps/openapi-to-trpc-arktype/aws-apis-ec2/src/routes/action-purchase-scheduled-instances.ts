import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PurchaseRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseScheduledInstancesRouter = t.router({
  getActionPurchaseScheduledInstances: t.procedure
    .input(
      type({
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        PurchaseRequest: type(type(type(PurchaseRequestSchema).and('unknown')).array()).and(
          type('unknown[] >= 1'),
        ),
        Action: "'PurchaseScheduledInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseScheduledInstances: t.procedure
    .input(type({ Action: "'PurchaseScheduledInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
