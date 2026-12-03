import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  describeRoute({
    operationId: 'get_pair_sim_jaccard_resource',
    responses: { '200': { description: 'Success' } },
    summary: 'Get pairwise similarity',
    tags: ['pair/sim'],
  }),
  validator('param', type({ id2: 'string', id1: 'string' })),
  validator('query', type({ 'object_category?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
