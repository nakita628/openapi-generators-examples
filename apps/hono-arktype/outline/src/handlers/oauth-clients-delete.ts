import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthClientsDeleteHandler = new Hono().post(
  '/oauthClients.delete',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
