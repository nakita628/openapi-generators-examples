import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPurchaseReservedNodeOfferingRouter = t.router({
  getActionPurchaseReservedNodeOffering: t.procedure
    .input(
      type({
        ReservedNodeOfferingId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NodeCount?': 'number.integer',
        Action: "'PurchaseReservedNodeOffering'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedNodeOffering: t.procedure
    .input(type({ Action: "'PurchaseReservedNodeOffering'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
