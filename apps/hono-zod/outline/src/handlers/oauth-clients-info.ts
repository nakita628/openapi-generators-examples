import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthClientsInfoHandler = new Hono().post(
  '/oauthClients.info',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }).exactOptional(),
      clientId: z
        .string()
        .max(1024)
        .meta({
          description:
            "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
          examples: ['2bquf8avrpdv31par42a'],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
