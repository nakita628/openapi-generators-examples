import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  ScreenshotNotFoundSchema,
  ScreenshotTestResponseSchema,
  ZippedScreenshotsSuccessSchema,
} from '../components'

export const testIdHandler = new Hono()
  .get(
    '/:test_id',
    describeRoute({
      description: 'To fetch specified screenshot details',
      operationId: 'screenshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScreenshotTestResponseSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ScreenshotNotFoundSchema)),
            },
          },
          description: 'Resource not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Fetch specified screenshot details',
      tags: ['Get Screenshots'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:test_id/zip',
    describeRoute({
      description: 'Fetch Zipped Screenshots',
      operationId: 'ZippedScreenshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ZippedScreenshotsSuccessSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ScreenshotNotFoundSchema)),
            },
          },
          description: 'Resource not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Fetch Zipped Screenshots',
      tags: ['Get Zipped Screenshots'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
