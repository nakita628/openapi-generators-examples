import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthClientsInfoHandler = new Hono().post(
  '/oauthClients.info',
  sValidator(
    'json',
    type({
      'id?': type('string.uuid').describe('Unique identifier for the OAuth client.'),
      'clientId?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
