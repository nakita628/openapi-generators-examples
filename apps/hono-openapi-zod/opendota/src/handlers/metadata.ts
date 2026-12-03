import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { MetadataResponseSchema } from '../components'

export const metadataHandler = new Hono().get(
  '/metadata',
  describeRoute({
    operationId: 'get_metadata',
    summary: 'GET /metadata',
    description: 'Site metadata',
    tags: ['metadata'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': { schema: resolver(MetadataResponseSchema) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
