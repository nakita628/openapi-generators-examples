import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  PaymentInitiationRecipientCreateRequestSchema,
  PaymentInitiationRecipientGetRequestSchema,
  PaymentInitiationRecipientListRequestSchema,
  PaymentInitiationPaymentCreateRequestSchema,
  PaymentInitiationPaymentReverseRequestSchema,
  PaymentInitiationPaymentGetRequestSchema,
  PaymentInitiationPaymentTokenCreateRequestSchema,
  PaymentInitiationConsentCreateRequestSchema,
  PaymentInitiationConsentGetRequestSchema,
  PaymentInitiationConsentRevokeRequestSchema,
  PaymentInitiationConsentPaymentExecuteRequestSchema,
  PaymentInitiationPaymentListRequestSchema,
} from '../components'

export const paymentInitiationHandler = new Hono()
  .post(
    '/payment_initiation/recipient/create',
    tbValidator('json', PaymentInitiationRecipientCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/reverse',
    tbValidator('json', PaymentInitiationPaymentReverseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/get',
    tbValidator('json', PaymentInitiationRecipientGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/list',
    tbValidator('json', PaymentInitiationRecipientListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/create',
    tbValidator('json', PaymentInitiationPaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/token/create',
    tbValidator('json', PaymentInitiationPaymentTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/create',
    tbValidator('json', PaymentInitiationConsentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/get',
    tbValidator('json', PaymentInitiationConsentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/revoke',
    tbValidator('json', PaymentInitiationConsentRevokeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/payment/execute',
    tbValidator('json', PaymentInitiationConsentPaymentExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/get',
    tbValidator('json', PaymentInitiationPaymentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/list',
    tbValidator('json', PaymentInitiationPaymentListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
