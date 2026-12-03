import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const suggestHandler = new Hono().get(
  '/suggest',
  describeRoute({
    description:
      'In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.',
    operationId: 'id',
    responses: {
      '200': {
        content: {
          'application/x-suggestions+json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'OK',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Suggest search terms based on a partial query',
    tags: ['SwaggerDocs'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.String,
        source: Schema.Literals(['NSIDC', 'ADE']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('NSIDC')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
