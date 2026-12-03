import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'json',
      v.union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/:verification/verify',
    sValidator('param', v.object({ verification: v.string() })),
    sValidator('json', v.union([VerifyEmailRequestSchema, VerifySmsRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
