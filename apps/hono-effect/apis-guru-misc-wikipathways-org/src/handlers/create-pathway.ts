import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const createPathwayHandler = new Hono().post(
  '/createPathway',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        gpml: Schema.String,
        auth: Schema.String,
        username: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
