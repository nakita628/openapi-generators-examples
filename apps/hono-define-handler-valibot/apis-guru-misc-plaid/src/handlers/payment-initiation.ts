import { Hono } from 'hono'
import {
  postPaymentInitiationConsentCreateHandler,
  postPaymentInitiationConsentGetHandler,
  postPaymentInitiationConsentPaymentExecuteHandler,
  postPaymentInitiationConsentRevokeHandler,
  postPaymentInitiationPaymentCreateHandler,
  postPaymentInitiationPaymentGetHandler,
  postPaymentInitiationPaymentListHandler,
  postPaymentInitiationPaymentReverseHandler,
  postPaymentInitiationPaymentTokenCreateHandler,
  postPaymentInitiationRecipientCreateHandler,
  postPaymentInitiationRecipientGetHandler,
  postPaymentInitiationRecipientListHandler,
} from '../routes'

export const paymentInitiationHandler = new Hono()
  .post(
    '/payment_initiation/consent/create',
    postPaymentInitiationConsentCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/consent/get',
    postPaymentInitiationConsentGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/consent/payment/execute',
    postPaymentInitiationConsentPaymentExecuteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/consent/revoke',
    postPaymentInitiationConsentRevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/payment/create',
    postPaymentInitiationPaymentCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/payment/get',
    postPaymentInitiationPaymentGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/payment/list',
    postPaymentInitiationPaymentListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/payment/reverse',
    postPaymentInitiationPaymentReverseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/payment/token/create',
    postPaymentInitiationPaymentTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/recipient/create',
    postPaymentInitiationRecipientCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/recipient/get',
    postPaymentInitiationRecipientGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_initiation/recipient/list',
    postPaymentInitiationRecipientListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
