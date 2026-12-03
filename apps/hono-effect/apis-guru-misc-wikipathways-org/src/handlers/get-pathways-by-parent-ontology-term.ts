import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const getPathwaysByParentOntologyTermHandler = new Hono().get(
  '/getPathwaysByParentOntologyTerm',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        term: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
