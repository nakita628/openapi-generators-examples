import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const getCurationTagHistoryHandler = new Hono().get(
  '/getCurationTagHistory',
  describeRoute({
    description: 'getCurationTagHistory',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'History', 'Curation tags'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pwId: Schema.String,
        timestamp: Schema.optionalKey(Schema.String),
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
