import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', IdentityVerificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/get',
    tbValidator('json', IdentityVerificationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/list',
    tbValidator('json', IdentityVerificationListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/retry',
    tbValidator('json', IdentityVerificationRetryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/autofill/create',
    tbValidator('json', IdentityVerificationAutofillCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
