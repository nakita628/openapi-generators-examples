import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  StopScreenshotNotFoundSchema,
  StopScreenshotSuccessSchema,
} from '../components'

export const stopHandler = new Hono().put(
  '/stop/:test_id',
  describeRoute({
    description: 'Stop specified screenshot test',
    operationId: 'stop screenshots test',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopScreenshotSuccessSchema)),
          },
        },
        description: 'successful operation',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessDeniedSchema)) },
        },
        description: 'Access denied. Auth error.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ForbiddenSchema)) },
        },
        description: 'Access denied. Auth error.',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopScreenshotNotFoundSchema)),
          },
        },
        description: 'Resource not found',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Stop specified screenshot test',
    tags: ['Stop Screenshot Test'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
