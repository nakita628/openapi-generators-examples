import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VerifyEmailSchema } from '../components'

export const verifyEmailHandler = new Hono()
  .put(
    '/verify-email',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('json', VerifyEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify-email',
    sValidator(
      'query',
      v.object({
        login: v.string(),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
