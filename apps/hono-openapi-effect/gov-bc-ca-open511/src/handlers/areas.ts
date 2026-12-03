import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const areasHandler = new Hono().get(
  '/areas',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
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
