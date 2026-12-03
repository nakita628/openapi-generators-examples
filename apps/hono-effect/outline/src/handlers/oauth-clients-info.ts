import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthClientsInfoHandler = new Hono().post(
  '/oauthClients.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the OAuth client.',
          }),
        ),
        clientId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
            jsonSchemaExamples: ['2bquf8avrpdv31par42a'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
