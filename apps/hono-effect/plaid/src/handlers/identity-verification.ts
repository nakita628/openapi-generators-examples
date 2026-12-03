import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(IdentityVerificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/get',
    sValidator('json', Schema.toStandardSchemaV1(IdentityVerificationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/list',
    sValidator('json', Schema.toStandardSchemaV1(IdentityVerificationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/retry',
    sValidator('json', Schema.toStandardSchemaV1(IdentityVerificationRetryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/autofill/create',
    sValidator('json', Schema.toStandardSchemaV1(IdentityVerificationAutofillCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
