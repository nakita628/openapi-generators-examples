import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthClientsDeleteHandler = new Hono().post(
  '/oauthClients.delete',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
