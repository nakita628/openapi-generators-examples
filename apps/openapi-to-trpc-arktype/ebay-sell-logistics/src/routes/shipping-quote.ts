import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ShippingQuoteRequestSchema, ShippingQuoteSchema } from '../components'

const t = initTRPC.create()

export const shippingQuoteRouter = t.router({
  postShippingQuote: t.procedure
    .input(
      ShippingQuoteRequestSchema.describe('The request object for <b>createShippingQuote</b>.'),
    )
    .output(ShippingQuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShippingQuoteShippingQuoteId: t.procedure
    .input(type({ shippingQuoteId: 'string' }))
    .output(ShippingQuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
