import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          orderField: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'One or more "field,direction" pairs, given as a single string or an array of strings.',
            ),
          ),
          topic: v.string(),
          search: v.string(),
          read: v.picklist(['true', 'false']),
          saved: v.picklist(['true', 'false']),
          createdAfter: v.string(),
          minimumSeverity: NotificationSeveritySchema,
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(NotificationSchema)) } },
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
          content: { 'application/json': { schema: resolver(v.array(NotificationSchema)) } },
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
