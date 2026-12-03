import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const getUserByOrcidHandler = new Hono().get(
  '/getUserByOrcid',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        orcid: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
