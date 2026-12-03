import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthClientsInfoHandler = new Hono().post(
  '/oauthClients.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(
        Type.String({ format: 'uuid', description: 'Unique identifier for the OAuth client.' }),
      ),
      clientId: Type.Optional(
        Type.String({
          maxLength: 1024,
          description:
            "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
          examples: ['2bquf8avrpdv31par42a'],
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
