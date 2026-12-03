import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    data: v.array(NotificationSettingSchema),
                    meta: PaginationMetaSchema,
                  }),
                ),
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[notification_profile_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_channel][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_event_condition_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[associated_record_type][eq]': v.optional(
          v.pipe(
            v.picklist(['account', 'phone_number']),
            v.metadata({ examples: ['phone_number'] }),
          ),
        ),
        'filter[status][eq]': v.optional(
          v.pipe(
            v.picklist([
              'enabled',
              'enable-received',
              'enable-pending',
              'enable-submtited',
              'delete-received',
              'delete-pending',
              'delete-submitted',
              'deleted',
            ]),
            v.metadata({ examples: ['enable-received'] }),
          ),
        ),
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
              schema: resolver(v.partial(v.object({ data: NotificationSettingSchema }))),
            },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationSettingSchema }))),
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
              schema: resolver(v.partial(v.object({ data: NotificationSettingSchema }))),
            },
          },
          description: 'A Notification Setting response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification setting',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(v.partial(v.object({ data: NotificationSettingSchema }))),
            },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationSettingSchema }))),
            },
          },
          description: 'A Notification Setting response - async',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification setting',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
