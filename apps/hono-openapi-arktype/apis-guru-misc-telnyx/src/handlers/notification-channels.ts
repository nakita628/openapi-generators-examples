import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotificationChannelSchema,
  PaginationMetaSchema,
  GenericErrorResponseResponse,
} from '../components'

export const notificationChannelsHandler = new Hono()
  .get(
    '/notification_channels',
    describeRoute({
      description: 'List notification channels.',
      operationId: 'listNotificationChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(NotificationChannelSchema).array(),
                  'meta?': PaginationMetaSchema,
                }),
              ),
            },
          },
          description: 'Returns a list of notification channels.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'List notification channels',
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
        'filter[channel_type_id][eq]?': "'webhook' | 'sms' | 'email' | 'voice'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification_channels',
    describeRoute({
      description: 'Create a notification channel.',
      operationId: 'createNotificationChannels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': NotificationChannelSchema })) },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a notification channel',
      tags: ['Notifications'],
    }),
    validator('json', NotificationChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification_channels/:id',
    describeRoute({
      description: 'Retrieve a notification channel.',
      operationId: 'retrieveNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': NotificationChannelSchema })) },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_channels/:id',
    describeRoute({
      description: 'Delete a notification channel.',
      operationId: 'deleteNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': NotificationChannelSchema })) },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification_channels/:id',
    describeRoute({
      description: 'Update a notification channel.',
      operationId: 'updateNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': NotificationChannelSchema })) },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', NotificationChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
