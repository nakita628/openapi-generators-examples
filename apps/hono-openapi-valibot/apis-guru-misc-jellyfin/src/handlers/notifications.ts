import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NameIdPairSchema,
  NotificationLevelSchema,
  NotificationResultDtoSchema,
  NotificationTypeInfoSchema,
  NotificationsSummaryDtoSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/Notifications/Admin',
    describeRoute({
      operationId: 'CreateAdminNotification',
      responses: {
        '204': { description: 'Notification sent.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sends a notification to all admins.',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      v.object({
        url: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The URL of the notification.')),
        ),
        level: v.optional(NotificationLevelSchema),
        name: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The name of the notification.'),
        ),
        description: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The description of the notification.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/Services',
    describeRoute({
      operationId: 'GetNotificationServices',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(NameIdPairSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(NameIdPairSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(NameIdPairSchema)),
            },
          },
          description: 'All notification services returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets notification services.',
      tags: ['Notifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/Types',
    describeRoute({
      operationId: 'GetNotificationTypes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(NotificationTypeInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(NotificationTypeInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(NotificationTypeInfoSchema)),
            },
          },
          description: 'All notification types returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets notification types.',
      tags: ['Notifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/:userId',
    describeRoute({
      operationId: 'GetNotifications',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NotificationResultDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(NotificationResultDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(NotificationResultDtoSchema),
            },
          },
          description: 'Notifications returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Gets a user's notifications.",
      tags: ['Notifications'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Read',
    describeRoute({
      operationId: 'SetRead',
      responses: {
        '204': { description: 'Notifications set as read.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets notifications as read.',
      tags: ['Notifications'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/:userId/Summary',
    describeRoute({
      operationId: 'GetNotificationsSummary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NotificationsSummaryDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(NotificationsSummaryDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(NotificationsSummaryDtoSchema),
            },
          },
          description: "Summary of user's notifications returned.",
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Gets a user's notification summary.",
      tags: ['Notifications'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Unread',
    describeRoute({
      operationId: 'SetUnread',
      responses: {
        '204': { description: 'Notifications set as unread.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets notifications as unread.',
      tags: ['Notifications'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
