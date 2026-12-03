import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const getRecentChangesHandler = new Hono().get(
  '/getRecentChanges',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        timestamp: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
