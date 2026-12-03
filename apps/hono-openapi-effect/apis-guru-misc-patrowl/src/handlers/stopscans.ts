import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiResponseSchema } from '../components'

export const stopscansHandler = new Hono().get(
  '/stopscans',
  describeRoute({
    description: 'Stop all current scans.',
    operationId: 'StopScansPage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Stop all scans',
    tags: ['patrowl-engine'],
  }),
  (c) => { throw new Error('Not implemented') },
)
