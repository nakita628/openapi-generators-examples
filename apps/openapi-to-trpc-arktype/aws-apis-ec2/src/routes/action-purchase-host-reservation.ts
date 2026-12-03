import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedHostIdSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseHostReservationRouter = t.router({
  getActionPurchaseHostReservation: t.procedure
    .input(
      type({
        'ClientToken?': 'string',
        'CurrencyCode?': "'USD'",
        HostIdSet: type(type(DedicatedHostIdSchema).and('unknown')).array(),
        'LimitPrice?': 'string',
        OfferingId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'PurchaseHostReservation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseHostReservation: t.procedure
    .input(type({ Action: "'PurchaseHostReservation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
