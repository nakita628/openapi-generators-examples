import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { VerifyEmailSchema } from '../components'

export const verifyEmailHandler = new Hono()
  .put(
    '/verify-email',
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', VerifyEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify-email',
    sValidator(
      'query',
      type({
        login: 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
