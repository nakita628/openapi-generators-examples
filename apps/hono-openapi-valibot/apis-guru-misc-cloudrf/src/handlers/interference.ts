import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('query', v.object({ network: v.string(), name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
