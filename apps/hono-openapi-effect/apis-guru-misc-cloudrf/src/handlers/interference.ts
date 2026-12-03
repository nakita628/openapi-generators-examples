import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const interferenceHandler = new Hono().get(
  '/interference',
  describeRoute({
    description:
      'Merge and analyse sites within a network channel to determine the best server at a given location. Each site will be dynamically allocated a monochrome colour from a palette and the strongest signal promoted at a given location.',
    operationId: 'interference',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Find the best server for overlapping coverage',
    tags: ['Analyse'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ network: Schema.String, name: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
