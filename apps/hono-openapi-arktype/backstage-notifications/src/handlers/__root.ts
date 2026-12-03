import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotificationSeveritySchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  ListNotificationsResponseSchema,
  ErrorResponseResponse,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      operationId: 'ListNotificationsLegacy',
      deprecated: true,
      description: 'Deprecated alias for `GET /notifications`.',
      responses: {
        '200': {
          description: 'A page of notifications for the current user.',
          content: { 'application/json': { schema: resolver(ListNotificationsResponseSchema) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderField?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'One or more "field,direction" pairs, given as a single string or an array of strings.',
          ),
        'topic?': 'string',
        'search?': 'string',
        'read?': "'true' | 'false'",
        'saved?': "'true' | 'false'",
        'createdAfter?': 'string',
        'minimumSeverity?': NotificationSeveritySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      operationId: 'CreateNotificationsLegacy',
      deprecated: true,
      description: 'Deprecated alias for `POST /notifications`.',
      responses: {
        '200': {
          description: 'The notifications that were created.',
          content: { 'application/json': { schema: resolver(type(NotificationSchema).array()) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', NotificationSendOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
