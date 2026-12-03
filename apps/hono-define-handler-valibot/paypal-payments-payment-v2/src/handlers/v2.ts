import { Hono } from 'hono'
import {
  getV2PaymentsAuthorizationsAuthorizationIdHandler,
  postV2PaymentsAuthorizationsAuthorizationIdCaptureHandler,
  postV2PaymentsAuthorizationsAuthorizationIdReauthorizeHandler,
  postV2PaymentsAuthorizationsAuthorizationIdVoidHandler,
  getV2PaymentsCapturesCaptureIdHandler,
  postV2PaymentsCapturesCaptureIdRefundHandler,
  postV2PaymentsFindEligibleMethodsHandler,
  getV2PaymentsRefundsRefundIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/payments/authorizations/:authorization_id',
    getV2PaymentsAuthorizationsAuthorizationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/capture',
    postV2PaymentsAuthorizationsAuthorizationIdCaptureHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/reauthorize',
    postV2PaymentsAuthorizationsAuthorizationIdReauthorizeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/void',
    postV2PaymentsAuthorizationsAuthorizationIdVoidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/captures/:capture_id',
    getV2PaymentsCapturesCaptureIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/captures/:capture_id/refund',
    postV2PaymentsCapturesCaptureIdRefundHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/find-eligible-methods',
    postV2PaymentsFindEligibleMethodsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/refunds/:refund_id',
    getV2PaymentsRefundsRefundIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
