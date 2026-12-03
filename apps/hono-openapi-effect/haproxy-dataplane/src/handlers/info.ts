import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { InfoSchema, DefaultErrorResponse } from '../components'

export const infoHandler = new Hono().get(
  '/info',
  describeRoute({
    description: 'Return API, hardware and OS information',
    operationId: 'getInfo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InfoSchema)) },
        },
        description: 'Success',
      },
      default: DefaultErrorResponse,
    },
    summary: 'Return API, hardware and OS information',
    tags: ['Information'],
  }),
  (c) => { throw new Error('Not implemented') },
)
