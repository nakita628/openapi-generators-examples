import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ActiveRegionsResponseSchema, GeneralErrorResponse } from '../components'

export const regionsHandler = new Hono().get(
  '/regions',
  describeRoute({
    summary: 'Get current active regions',
    description: 'Retrieves the list of supported Neon regions\n',
    tags: ['Region'],
    operationId: 'getActiveRegions',
    responses: {
      '200': {
        description: 'The list of active regions',
        content: { 'application/json': { schema: resolver(ActiveRegionsResponseSchema) } },
      },
      default: GeneralErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
