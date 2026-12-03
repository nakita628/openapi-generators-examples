import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthClientsRotateSecretHandler = new Hono().post(
  '/oauthClients.rotate_secret',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
