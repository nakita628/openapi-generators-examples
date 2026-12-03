import { Hono } from 'hono'
import {
  getVerifiedSendersHandler,
  postVerifiedSendersHandler,
  getVerifiedSendersDomainsHandler,
  postVerifiedSendersResendIdHandler,
  getVerifiedSendersStepsCompletedHandler,
  getVerifiedSendersVerifyTokenHandler,
  deleteVerifiedSendersIdHandler,
  patchVerifiedSendersIdHandler,
} from '../routes'

export const verifiedSendersHandler = new Hono()
  .get(
    '/verified_senders',
    getVerifiedSendersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verified_senders',
    postVerifiedSendersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/verified_senders/domains',
    getVerifiedSendersDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verified_senders/resend/:id',
    postVerifiedSendersResendIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/verified_senders/steps_completed',
    getVerifiedSendersStepsCompletedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/verified_senders/verify/:token',
    getVerifiedSendersVerifyTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/verified_senders/:id',
    deleteVerifiedSendersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/verified_senders/:id',
    patchVerifiedSendersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
