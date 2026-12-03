import { Elysia, t } from 'elysia'
import {
  CreditNoteWebhookEventSchema,
  OverpaymentWebhookEventSchema,
  PaymentWebhookEventSchema,
  PrepaymentWebhookEventSchema,
  WebhookEventSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    CreditNoteWebhookEvent: CreditNoteWebhookEventSchema,
    OverpaymentWebhookEvent: OverpaymentWebhookEventSchema,
    PaymentWebhookEvent: PaymentWebhookEventSchema,
    PrepaymentWebhookEvent: PrepaymentWebhookEventSchema,
    WebhookEvent: WebhookEventSchema,
  })
  .post('/webhooks/invoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookEvent',
    response: { 200: 'WebhookEvent', 401: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Invoices Webhook Endpoint',
      description: 'Invoice (Create, Update)',
      operationId: 'publishInvoiceEvent',
    },
  })
  .post('/webhooks/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookEvent',
    response: { 200: 'WebhookEvent', 401: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Subscriptions Webhook Endpoint',
      description: 'Subscription (Create, Update)',
      operationId: 'publishSubscriptionEvent',
    },
  })
  .post('/webhooks/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookEvent',
    response: { 200: 'WebhookEvent', 401: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Contacts Webhook Endpoint',
      description: 'Contact (Create, Update)',
      operationId: 'publishContactEvent',
    },
  })
  .post('/webhooks/creditNotes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditNoteWebhookEvent',
    response: { 200: 'WebhookEvent', 401: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Credit Notes Webhook Endpoint',
      description: 'Credit Note (Create, Update)',
      operationId: 'publishCreditNoteEvent',
    },
  })
  .post('/webhooks/prepayments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrepaymentWebhookEvent',
    response: { 200: 'WebhookEvent', 401: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Prepayments Webhook Endpoint',
      description: 'Prepayment (Create, Update)',
      operationId: 'publishPrepaymentEvent',
    },
  })
  .post('/webhooks/overpayments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OverpaymentWebhookEvent',
    response: { 200: 'WebhookEvent', 401: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Overpayments Webhook Endpoint',
      description: 'Overpayment (Create, Update)',
      operationId: 'publishOverpaymentEvent',
    },
  })
  .post('/webhooks/payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentWebhookEvent',
    response: { 200: 'WebhookEvent', 401: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Payments Webhook Endpoint',
      description: 'Payment (Create, Update)',
      operationId: 'publishPaymentEvent',
    },
  })
