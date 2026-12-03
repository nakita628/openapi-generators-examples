import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateShipmentFromQuoteRequestSchema, ShipmentSchema } from '../components'

const t = initTRPC.create()

export const shipmentRouter = t.router({
  postShipmentCreateFromShippingQuote: t.procedure
    .input(CreateShipmentFromQuoteRequestSchema.describe('The create shipment from quote request.'))
    .output(ShipmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentId: t.procedure
    .input(type({ shipmentId: 'string' }))
    .output(ShipmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentShipmentIdCancel: t.procedure
    .input(type({ shipmentId: 'string' }))
    .output(ShipmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentIdDownloadLabelFile: t.procedure
    .input(type({ shipmentId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
