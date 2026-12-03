import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiResponseSchema } from '../components'

export const infoHandler = new Hono().get(
  '/info',
  describeRoute({
    description: 'Return information on engine.',
    operationId: 'getInfoPage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Engine info page',
    tags: ['patrowl-engine'],
  }),
  (c) => { throw new Error('Not implemented') },
)
