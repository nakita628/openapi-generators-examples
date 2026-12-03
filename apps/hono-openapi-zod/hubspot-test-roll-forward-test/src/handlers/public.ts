import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TestListWidgetResponseSchema, ErrorResponse } from '../components'

export const publicHandler = new Hono()
  .get(
    '/public/api/versioning/test/2026-09/widgets',
    describeRoute({
      tags: ['Basic'],
      operationId: 'get-/public/api/versioning/test/2026-09/widgets',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(TestListWidgetResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    describeRoute({
      tags: ['Basic'],
      operationId: 'post-/public/api/versioning/test/2026-09/widgets',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(z.string().meta({ examples: [null] })),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', z.string().meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    describeRoute({
      tags: ['Basic'],
      operationId: 'get-/public/api/versioning/test/2026-09/widgets/{widgetId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(z.string().meta({ examples: [null] })),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('param', z.object({ widgetId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    describeRoute({
      tags: ['Basic'],
      operationId: 'put-/public/api/versioning/test/2026-09/widgets/{widgetId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(z.string().meta({ examples: [null] })),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('param', z.object({ widgetId: z.string().meta({ examples: [null] }) })),
    validator('json', z.string().meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    describeRoute({
      tags: ['Basic'],
      operationId: 'delete-/public/api/versioning/test/2026-09/widgets/{widgetId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [],
    }),
    validator('param', z.object({ widgetId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
