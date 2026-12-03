import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  describeRoute({
    operationId: 'get_pair_sim_jaccard_resource',
    responses: { '200': { description: 'Success' } },
    summary: 'Get pairwise similarity',
    tags: ['pair/sim'],
  }),
  validator('param', v.object({ id2: v.string(), id1: v.string() })),
  validator('query', v.partial(v.object({ object_category: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
