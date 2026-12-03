import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationRecipientCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/reverse',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationPaymentReverseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/get',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationRecipientGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/list',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationRecipientListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/create',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationPaymentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/token/create',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationPaymentTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/create',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationConsentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/get',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationConsentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/revoke',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationConsentRevokeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/payment/execute',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PaymentInitiationConsentPaymentExecuteRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/get',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationPaymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/list',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInitiationPaymentListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
