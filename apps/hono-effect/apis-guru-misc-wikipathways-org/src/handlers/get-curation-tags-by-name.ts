import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const getCurationTagsByNameHandler = new Hono().get(
  '/getCurationTagsByName',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        tagName: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
