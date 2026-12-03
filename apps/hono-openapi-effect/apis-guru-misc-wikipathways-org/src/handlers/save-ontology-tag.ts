import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const saveOntologyTagHandler = new Hono().get(
  '/saveOntologyTag',
  describeRoute({
    description: 'saveOntologyTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pwId: Schema.String,
        term: Schema.String,
        termId: Schema.String,
        auth: Schema.String,
        user: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
