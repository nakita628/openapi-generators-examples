import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const suggestHandler = new Hono().get(
  '/suggest',
  describeRoute({
    description:
      'In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.',
    operationId: 'id',
    responses: {
      '200': {
        content: { 'application/x-suggestions+json': { schema: resolver(type('string')) } },
        description: 'OK',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Suggest search terms based on a partial query',
    tags: ['SwaggerDocs'],
  }),
  validator('query', type({ q: 'string', source: "'NSIDC' | 'ADE'" })),
  (c) => { throw new Error('Not implemented') },
)
