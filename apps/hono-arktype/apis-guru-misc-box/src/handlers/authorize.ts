import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    type({
      response_type: "'code'",
      client_id: 'string',
      'redirect_uri?': 'string.url',
      'state?': 'string',
      'scope?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
