import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const jurisdictiongeographyHandler = new Hono().get(
  '/jurisdictiongeography',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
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
