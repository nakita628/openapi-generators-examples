import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { RegionSchema } from '../components'

export const sharedRegionsHandler = new Hono().get(
  '/shared-regions',
  describeRoute({
    operationId: 'listSharedRegions',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(RegionSchema).array()) } },
        description: 'List of all shared regions',
      },
    },
    summary: 'List all shared regions',
    tags: ['regions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
