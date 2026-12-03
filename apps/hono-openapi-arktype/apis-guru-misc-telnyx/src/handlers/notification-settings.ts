import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'data?': type(NotificationSettingSchema).array(),
                  'meta?': PaginationMetaSchema,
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[notification_profile_id][eq]?': 'string',
        'filter[notification_channel][eq]?': 'string',
        'filter[notification_event_condition_id][eq]?': 'string',
        'filter[associated_record_type][eq]?': "'account' | 'phone_number'",
        'filter[status][eq]?':
          "'enabled' | 'enable-received' | 'enable-pending' | 'enable-submtited' | 'delete-received' | 'delete-pending' | 'delete-submitted' | 'deleted'",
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
            'application/json': { schema: resolver(type({ 'data?': NotificationSettingSchema })) },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': NotificationSettingSchema })) },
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
            'application/json': { schema: resolver(type({ 'data?': NotificationSettingSchema })) },
          },
          description: 'A Notification Setting response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification setting',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
            'application/json': { schema: resolver(type({ 'data?': NotificationSettingSchema })) },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': NotificationSettingSchema })) },
          },
          description: 'A Notification Setting response - async',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification setting',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
