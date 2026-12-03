import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/me',
    sValidator(
      'query',
      type({
        'civility?': 'string',
        'firstname?': 'string',
        'lastname?': 'string',
        'password?': 'string',
        'email?': 'string.email',
        'image?': 'File',
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
