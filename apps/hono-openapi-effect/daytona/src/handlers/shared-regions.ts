import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { RegionSchema } from '../components'

export const sharedRegionsHandler = new Hono().get(
  '/shared-regions',
  describeRoute({
    operationId: 'listSharedRegions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RegionSchema))),
          },
        },
        description: 'List of all shared regions',
      },
    },
    summary: 'List all shared regions',
    tags: ['regions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
