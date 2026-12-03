import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bookingsRouter = t.router({
  getBookingsCancelReasons: t.procedure
    .output(type(CancellationReasonsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookingsBookingReferenceCancel: t.procedure
    .input(
      type({
        'booking-reference': 'string',
        'reasonCode?': type('string').describe(
          'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
        ),
      }),
    )
    .output(CancelBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookingsBookingReferenceCancelQuote: t.procedure
    .input(type({ 'booking-reference': 'string' }))
    .output(CancelBookingQuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
