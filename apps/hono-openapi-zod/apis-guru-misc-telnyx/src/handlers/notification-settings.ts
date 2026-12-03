import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotificationSettingSchema,
  PaginationMetaSchema,
  GenericErrorResponseResponse,
} from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification_settings',
    describeRoute({
      description: 'List notification settings.',
      operationId: 'listNotificationSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(NotificationSettingSchema).exactOptional(),
                  meta: PaginationMetaSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns a list of notification settings.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'List notification settings',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[notification_profile_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_channel][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_event_condition_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[associated_record_type][eq]': z
          .enum(['account', 'phone_number'])
          .meta({ examples: ['phone_number'] })
          .exactOptional(),
        'filter[status][eq]': z
          .enum([
            'enabled',
            'enable-received',
            'enable-pending',
            'enable-submtited',
            'delete-received',
            'delete-pending',
            'delete-submitted',
            'deleted',
          ])
          .meta({ examples: ['enable-received'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification_settings',
    describeRoute({
      description: 'Add a notification setting.',
      operationId: 'createNotificationSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: NotificationSettingSchema.exactOptional() })),
            },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: NotificationSettingSchema.exactOptional() })),
            },
          },
          description: 'A Notification Setting response - async',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Add a Notification Setting',
      tags: ['Notifications'],
    }),
    validator('json', NotificationSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification_settings/:id',
    describeRoute({
      description: 'Retrieve a notification setting.',
      operationId: 'retrieveNotificationSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: NotificationSettingSchema.exactOptional() })),
            },
          },
          description: 'A Notification Setting response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification setting',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_settings/:id',
    describeRoute({
      description: 'Delete a notification setting.',
      operationId: 'deleteNotificationSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: NotificationSettingSchema.exactOptional() })),
            },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: NotificationSettingSchema.exactOptional() })),
            },
          },
          description: 'A Notification Setting response - async',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification setting',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
