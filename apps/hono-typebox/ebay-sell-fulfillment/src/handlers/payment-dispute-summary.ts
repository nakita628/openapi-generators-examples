import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const paymentDisputeSummaryHandler = new Hono().get(
  '/payment_dispute_summary',
  tbValidator(
    'query',
    Type.Object({
      order_id: Type.Optional(Type.String()),
      buyer_username: Type.Optional(Type.String()),
      open_date_from: Type.Optional(Type.String()),
      open_date_to: Type.Optional(Type.String()),
      payment_dispute_status: Type.Optional(Type.String()),
      limit: Type.Optional(Type.String()),
      offset: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
