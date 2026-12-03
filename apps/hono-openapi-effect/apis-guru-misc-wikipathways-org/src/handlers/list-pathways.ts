import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const listPathwaysHandler = new Hono().get(
  '/listPathways',
  describeRoute({
    description: 'listPathways',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'All functions'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        organism: Schema.optionalKey(Schema.String),
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
