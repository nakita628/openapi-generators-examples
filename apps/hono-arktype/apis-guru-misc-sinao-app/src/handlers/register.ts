import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const registerHandler = new Hono().post(
  '/register',
  sValidator(
    'query',
    type({
      email: 'string.email',
      password: 'string',
      cgu: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'firstname?': 'string',
      'lastname?': 'string',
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
