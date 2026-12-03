import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono().get(
  '/oauth',
  sValidator(
    'query',
    type({
      response_type: "'code'",
      client_id: 'string',
      redirect_uri: 'string',
      code_challenge_method: "'S256'",
      code_challenge: 'string',
      'scope?': 'string',
      'username?': 'string',
      'state?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
