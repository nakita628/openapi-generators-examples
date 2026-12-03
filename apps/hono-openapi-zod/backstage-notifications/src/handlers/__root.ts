import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        orderField: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'One or more "field,direction" pairs, given as a single string or an array of strings.',
          })
          .exactOptional(),
        topic: z.string().exactOptional(),
        search: z.string().exactOptional(),
        read: z.enum(['true', 'false']).exactOptional(),
        saved: z.enum(['true', 'false']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        minimumSeverity: NotificationSeveritySchema.exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(NotificationSchema)) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', NotificationSendOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
