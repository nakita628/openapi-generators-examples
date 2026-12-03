import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('json', type(AddEmailVerificationRequestSchema).or(AddSmsVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/:verification/verify',
    sValidator('param', type({ verification: 'string' })),
    sValidator('json', type(VerifyEmailRequestSchema).or(VerifySmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
