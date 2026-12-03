import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ScreenshotTestResponseSchema) } },
          description: 'successful operation',
        },
        '401': {
          content: { 'application/json': { schema: resolver(AccessDeniedSchema) } },
          description: 'Access denied. Auth error.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ForbiddenSchema) } },
          description: 'Access denied. Auth error.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ScreenshotNotFoundSchema) } },
          description: 'Resource not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Fetch specified screenshot details',
      tags: ['Get Screenshots'],
    }),
    validator('param', z.object({ test_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:test_id/zip',
    describeRoute({
      description: 'Fetch Zipped Screenshots',
      operationId: 'ZippedScreenshots',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ZippedScreenshotsSuccessSchema) } },
          description: 'successful operation',
        },
        '401': {
          content: { 'application/json': { schema: resolver(AccessDeniedSchema) } },
          description: 'Access denied. Auth error.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ForbiddenSchema) } },
          description: 'Access denied. Auth error.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ScreenshotNotFoundSchema) } },
          description: 'Resource not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Fetch Zipped Screenshots',
      tags: ['Get Zipped Screenshots'],
    }),
    validator('param', z.object({ test_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
