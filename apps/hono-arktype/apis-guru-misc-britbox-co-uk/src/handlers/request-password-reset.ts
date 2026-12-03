import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PasswordResetEmailRequestSchema } from '../components'

export const requestPasswordResetHandler = new Hono().post(
  '/request-password-reset',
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
  sValidator('json', PasswordResetEmailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
