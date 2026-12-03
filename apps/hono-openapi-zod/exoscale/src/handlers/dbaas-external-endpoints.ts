import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { DbaasExternalEndpointSchema } from '../components'

export const dbaasExternalEndpointsHandler = new Hono().get(
  '/dbaas-external-endpoints',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              z.object({ 'dbaas-endpoints': z.array(DbaasExternalEndpointSchema).exactOptional() }),
            ),
          },
        },
      },
    },
    description: '[BETA] List available external endpoints for integrations',
    summary: '',
    operationId: 'list-dbaas-external-endpoints',
  }),
  (c) => { throw new Error('Not implemented') },
)
