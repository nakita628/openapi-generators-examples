import { Elysia, t } from 'elysia'
import {
  OrderItem2Schema,
  AcceptanceRequestedSchema,
  OrderAddressSchema,
  OrderItemRestrictionSchema,
} from '../../components/schemas'
import { AcceptanceRequestedModel } from './model'

export const acceptanceRequested = new Elysia()
  .model({
    OrderItem2: OrderItem2Schema,
    AcceptanceRequested: AcceptanceRequestedSchema,
    OrderAddress: OrderAddressSchema,
    OrderItemRestriction: OrderItemRestrictionSchema,
  })
  .post('/acceptance-requested', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AcceptanceRequested',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Acceptance requested',
      description:
        'This webhook will be invoked whenever acceptance has been requested for the order.',
      operationId: 'postAcceptanceRequested',
    },
  })
