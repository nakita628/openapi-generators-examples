import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  PaymentInitiationConsentCreateRequestSchema,
  PaymentInitiationConsentGetRequestSchema,
  PaymentInitiationConsentPaymentExecuteRequestSchema,
  PaymentInitiationConsentRevokeRequestSchema,
  PaymentInitiationPaymentCreateRequestSchema,
  PaymentInitiationPaymentGetRequestSchema,
  PaymentInitiationPaymentListRequestSchema,
  PaymentInitiationPaymentReverseRequestSchema,
  PaymentInitiationPaymentTokenCreateRequestSchema,
  PaymentInitiationRecipientCreateRequestSchema,
  PaymentInitiationRecipientGetRequestSchema,
  PaymentInitiationRecipientListRequestSchema,
} from '../components'

export const paymentInitiationHandler = new Hono()
  .post(
    '/payment_initiation/consent/create',
    sValidator('json', PaymentInitiationConsentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/get',
    sValidator('json', PaymentInitiationConsentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/payment/execute',
    sValidator('json', PaymentInitiationConsentPaymentExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/revoke',
    sValidator('json', PaymentInitiationConsentRevokeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/create',
    sValidator('json', PaymentInitiationPaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/get',
    sValidator('json', PaymentInitiationPaymentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/list',
    sValidator('json', PaymentInitiationPaymentListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/reverse',
    sValidator('json', PaymentInitiationPaymentReverseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/token/create',
    sValidator('json', PaymentInitiationPaymentTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/create',
    sValidator('json', PaymentInitiationRecipientCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/get',
    sValidator('json', PaymentInitiationRecipientGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/list',
    sValidator('json', PaymentInitiationRecipientListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
