import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  ScreenshotPayloadSchema,
  StartScreenshotBadRequestSchema,
  StartScreenshotSuccessSchema,
} from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description: 'Start Screenshot Test',
    operationId: 'Start Screenshot Test',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartScreenshotSuccessSchema)),
          },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartScreenshotBadRequestSchema)),
          },
        },
        description: 'Bad Request',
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
    },
    security: [{ basicAuth: [] }],
    summary: 'Start Screenshot Test',
    tags: ['Start Screenshot Test'],
  }),
  validator('json', Schema.toStandardSchemaV1(ScreenshotPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
