import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  describeRoute({
    operationId: 'get_pair_sim_jaccard_resource',
    responses: { '200': { description: 'Success' } },
    summary: 'Get pairwise similarity',
    tags: ['pair/sim'],
  }),
  validator('param', z.object({ id2: z.string(), id1: z.string() })),
  validator('query', z.object({ object_category: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
