import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The URL of the notification.' }),
          ),
          level: Schema.optionalKey(NotificationLevelSchema),
          name: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
            .annotate({ description: 'The name of the notification.' }),
          description: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
            .annotate({ description: 'The description of the notification.' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NotificationTypeInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NotificationTypeInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NotificationTypeInfoSchema))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationResultDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationResultDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationResultDtoSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/:userId/Summary',
    describeRoute({
      operationId: 'GetNotificationsSummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationsSummaryDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationsSummaryDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationsSummaryDtoSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
