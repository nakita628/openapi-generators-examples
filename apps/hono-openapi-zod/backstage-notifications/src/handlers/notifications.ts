import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotificationSeveritySchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  UpdateNotificationsRequestSchema,
  ListNotificationsResponseSchema,
  ErrorResponseResponse,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      operationId: 'ListNotifications',
      description: 'List notifications for the current user.',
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
    '/notifications',
    describeRoute({
      operationId: 'CreateNotifications',
      description: 'Send a notification to one or more recipients (service credentials required).',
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
  .post(
    '/notifications/update',
    describeRoute({
      operationId: 'UpdateNotifications',
      description: 'Mark notifications as read/unread or saved/unsaved.',
      responses: {
        '200': {
          description: 'The notifications that were updated.',
          content: { 'application/json': { schema: resolver(z.array(NotificationSchema)) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', UpdateNotificationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    describeRoute({
      operationId: 'GetNotification',
      description: 'Get a single notification by id for the current user.',
      responses: {
        '200': {
          description: 'The requested notification.',
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
