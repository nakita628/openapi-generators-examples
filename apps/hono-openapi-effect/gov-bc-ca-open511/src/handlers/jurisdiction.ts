import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const jurisdictionHandler = new Hono().get(
  '/jurisdiction',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    tags: ['resources'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['json', 'xml']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
