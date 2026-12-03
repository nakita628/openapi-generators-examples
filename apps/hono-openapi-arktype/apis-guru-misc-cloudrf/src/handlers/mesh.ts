import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const meshHandler = new Hono().get(
  '/mesh',
  describeRoute({
    description:
      "A merge of 'area' calculations for a network to create a single super layer. Stronger signals are promoted over weaker ones. The same colour key must be used.",
    operationId: 'mesh',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Merge sites into a super layer.',
    tags: ['Analyse'],
  }),
  validator('query', type({ network: 'string', name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
