import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VerifyEmailSchema } from '../components'

export const verifyEmailHandler = new Hono()
  .put(
    '/verify-email',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', VerifyEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify-email',
    sValidator(
      'query',
      z.object({
        login: z.string(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
