import { Hono } from 'hono'
import {
  deletePaymentsV1AuthorizationsAuthorizationTokenHandler,
  postPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenHandler,
  postPaymentsV1AuthorizationsAuthorizationTokenOrderHandler,
  postPaymentsV1SessionsHandler,
  getPaymentsV1SessionsSessionIdHandler,
  postPaymentsV1SessionsSessionIdHandler,
} from '../routes'

export const paymentsHandler = new Hono()
  .delete(
    '/payments/v1/authorizations/:authorizationToken',
    deletePaymentsV1AuthorizationsAuthorizationTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    postPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/order',
    postPaymentsV1AuthorizationsAuthorizationTokenOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/v1/sessions',
    postPaymentsV1SessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments/v1/sessions/:session_id',
    getPaymentsV1SessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/v1/sessions/:session_id',
    postPaymentsV1SessionsSessionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
