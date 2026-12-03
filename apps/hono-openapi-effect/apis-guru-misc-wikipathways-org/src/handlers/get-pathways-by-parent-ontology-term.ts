import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const getPathwaysByParentOntologyTermHandler = new Hono().get(
  '/getPathwaysByParentOntologyTerm',
  describeRoute({
    description: 'getPathwaysByParentOntologyTerm',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
  }),
  validator(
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
