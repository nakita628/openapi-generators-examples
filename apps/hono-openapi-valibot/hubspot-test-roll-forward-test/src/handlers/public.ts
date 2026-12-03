import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', v.pipe(v.string(), v.metadata({ examples: [null] }))),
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
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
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
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('json', v.pipe(v.string(), v.metadata({ examples: [null] }))),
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
    validator(
      'param',
      v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
