import { Hono } from 'hono'
import {
  getSignRequestsHandler,
  postSignRequestsHandler,
  getSignRequestsSignRequestIdHandler,
  postSignRequestsSignRequestIdCancelHandler,
  postSignRequestsSignRequestIdResendHandler,
} from '../routes'

export const signRequestsHandler = new Hono()
  .get(
    '/sign_requests',
    getSignRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sign_requests',
    postSignRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sign_requests/:sign_request_id',
    getSignRequestsSignRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sign_requests/:sign_request_id/cancel',
    postSignRequestsSignRequestIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    postSignRequestsSignRequestIdResendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
