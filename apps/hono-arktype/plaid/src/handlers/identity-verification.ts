import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  IdentityVerificationAutofillCreateRequestSchema,
  IdentityVerificationCreateRequestSchema,
  IdentityVerificationGetRequestSchema,
  IdentityVerificationListRequestSchema,
  IdentityVerificationRetryRequestSchema,
} from '../components'

export const identityVerificationHandler = new Hono()
  .post(
    '/identity_verification/create',
    sValidator('json', IdentityVerificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/get',
    sValidator('json', IdentityVerificationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/list',
    sValidator('json', IdentityVerificationListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/retry',
    sValidator('json', IdentityVerificationRetryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/autofill/create',
    sValidator('json', IdentityVerificationAutofillCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
