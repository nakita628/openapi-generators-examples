import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthClientsRotateSecretHandler = new Hono().post(
  '/oauthClients.rotate_secret',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
