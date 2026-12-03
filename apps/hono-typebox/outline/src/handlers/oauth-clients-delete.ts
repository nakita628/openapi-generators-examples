import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthClientsDeleteHandler = new Hono().post(
  '/oauthClients.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the OAuth client.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
