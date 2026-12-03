import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('json', z.xor([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/:verification/verify',
    sValidator('param', z.object({ verification: z.string() })),
    sValidator('json', z.xor([VerifyEmailRequestSchema, VerifySmsRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
