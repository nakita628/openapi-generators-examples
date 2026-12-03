import { Hono } from 'hono'
import {
  postIdentityVerificationCreateHandler,
  postIdentityVerificationGetHandler,
  postIdentityVerificationListHandler,
  postIdentityVerificationRetryHandler,
  postIdentityVerificationAutofillCreateHandler,
} from '../routes'

export const identityVerificationHandler = new Hono()
  .post(
    '/identity_verification/create',
    postIdentityVerificationCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity_verification/get',
    postIdentityVerificationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity_verification/list',
    postIdentityVerificationListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity_verification/retry',
    postIdentityVerificationRetryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity_verification/autofill/create',
    postIdentityVerificationAutofillCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
