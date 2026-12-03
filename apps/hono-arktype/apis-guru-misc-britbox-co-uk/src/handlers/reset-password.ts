import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PasswordResetRequestSchema } from '../components'

export const resetPasswordHandler = new Hono().post(
  '/reset-password',
  sValidator(
    'query',
    type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    }),
  ),
  sValidator('json', PasswordResetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
