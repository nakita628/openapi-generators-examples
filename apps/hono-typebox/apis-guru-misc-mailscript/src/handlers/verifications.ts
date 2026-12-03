import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../components'

export const verificationsHandler = new Hono()
  .get('/verifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/verifications',
    tbValidator(
      'json',
      Type.Union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/:verification/verify',
    tbValidator('param', Type.Object({ verification: Type.String() })),
    tbValidator('json', Type.Union([VerifyEmailRequestSchema, VerifySmsRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
