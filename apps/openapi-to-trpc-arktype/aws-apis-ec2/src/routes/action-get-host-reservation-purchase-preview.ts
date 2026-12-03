import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionGetHostReservationPurchasePreviewRouter = t.router({
  getActionGetHostReservationPurchasePreview: t.procedure
    .input(
      type({
        HostIdSet: type(type(DedicatedHostIdSchema).and('unknown')).array(),
        OfferingId: 'string',
        Action: "'GetHostReservationPurchasePreview'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetHostReservationPurchasePreview: t.procedure
    .input(type({ Action: "'GetHostReservationPurchasePreview'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
