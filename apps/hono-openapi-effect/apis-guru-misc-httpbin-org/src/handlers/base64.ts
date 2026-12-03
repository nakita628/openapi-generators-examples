import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const base64Handler = new Hono().get(
  '/base64/:value',
  describeRoute({
    responses: { '200': { description: 'Decoded base64 content.' } },
    summary: 'Decodes base64url-encoded string.',
    tags: ['Dynamic data'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('SFRUUEJJTiBpcyBhd2Vzb21l')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
