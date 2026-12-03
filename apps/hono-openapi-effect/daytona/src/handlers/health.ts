import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  HealthControllerCheck200ResponseSchema,
  HealthControllerCheck503ResponseSchema,
} from '../components'

export const healthHandler = new Hono()
  .get(
    '/health',
    describeRoute({
      operationId: 'HealthController_live',
      responses: { '200': { description: '' } },
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/ready',
    describeRoute({
      operationId: 'HealthController_check',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthControllerCheck200ResponseSchema)),
            },
          },
          description: 'The Health Check is successful',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthControllerCheck503ResponseSchema)),
            },
          },
          description: 'The Health Check is not successful',
        },
      },
      security: [{ bearer: [] }],
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
