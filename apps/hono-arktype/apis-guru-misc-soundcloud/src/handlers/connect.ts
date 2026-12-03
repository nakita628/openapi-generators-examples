import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const connectHandler = new Hono().get(
  '/connect',
  sValidator(
    'query',
    type({
      client_id: 'string',
      redirect_uri: 'string',
      response_type: "'code' | 'token' | 'code_and_token'",
      scope: 'string',
      'state?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
