import { t, type UnwrapSchema } from 'elysia'
import { CancellationReasonsResponseSchema } from '../../components/schemas'

export const BookingsModel = {
  cancellationReasonsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  cancellationReasonsResponse200: t.Array(CancellationReasonsResponseSchema),
  cancelBookingParams: t.Object({ 'booking-reference': t.String() }),
  cancelBookingHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  cancelBookingResponse400: t.Object({
    code: t.Optional(t.Literal('BAD_REQUEST', { example: 'BAD_REQUEST' })),
    message: t.Optional(
      t.Literal('Missing cancellation reason', { example: 'Missing cancellation reason' }),
    ),
    timestamp: t.Optional(
      t.String({ example: '2019-09-17T03:20:45.737043Z', description: 'Timestamp of the request' }),
    ),
    trackingId: t.Optional(
      t.String({
        example: 'XXXX',
        description: 'Tracking identifier for this error response (useful when seeking support)',
      }),
    ),
  }),
  cancelBookingResponse404: t.Object({
    code: t.Optional(t.Literal('NOT_FOUND', { example: 'NOT_FOUND' })),
    message: t.Optional(
      t.Literal('Booking not found', {
        example: 'Booking not found',
        description:
          'The specified booking was not found; or, it was not created with this API key',
      }),
    ),
    timestamp: t.Optional(
      t.String({ example: '2019-09-17T03:20:45.737043Z', description: 'Timestamp of the request' }),
    ),
    trackingId: t.Optional(
      t.String({
        example: 'XXXX',
        description: 'Tracking identifier for this error response (useful when seeking support)',
      }),
    ),
  }),
  cancelBookingQuoteParams: t.Object({ 'booking-reference': t.String() }),
} as const

export type BookingsModel = {
  [k in keyof typeof BookingsModel]: UnwrapSchema<(typeof BookingsModel)[k]>
}
