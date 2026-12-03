import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const findPathwaysByLiteratureHandler = new Hono().get(
  '/findPathwaysByLiterature',
  describeRoute({
    description: 'findPathwaysByLiterature',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Search', 'All functions'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
