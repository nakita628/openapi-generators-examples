import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    type({
      provider: type('string').and(/^[a-zA-Z0-9]+$/),
      scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
      'invite_token?': 'string',
      'redirect_to?': 'string.url',
      'code_challenge_method?': "'plain' | 's256'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
