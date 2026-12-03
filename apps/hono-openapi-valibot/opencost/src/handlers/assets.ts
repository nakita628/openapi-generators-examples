import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AssetsResponseSchema } from '../components'

export const assetsHandler = new Hono().get(
  '/assets',
  describeRoute({
    summary: 'query for underlying infrastructure assets',
    description: 'Returns the costs of Nodes, Disks, and Load Balancers.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssetsResponseSchema) } },
      },
      '400': { description: 'Bad request — missing or invalid `window` parameter' },
      '500': { description: 'Internal server error — computing or filtering assets failed' },
    },
  }),
  validator('query', v.object({ window: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
