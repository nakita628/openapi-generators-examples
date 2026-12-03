import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const getOntologyTermsByPathwayHandler = new Hono().get(
  '/getOntologyTermsByPathway',
  describeRoute({
    description: 'getOntologyTermsByPathway',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway information', 'Curation tags', 'All functions'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pwId: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
