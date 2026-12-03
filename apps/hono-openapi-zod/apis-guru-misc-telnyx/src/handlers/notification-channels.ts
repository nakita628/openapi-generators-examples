import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z.array(NotificationChannelSchema).exactOptional(),
                  meta: PaginationMetaSchema.exactOptional(),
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
        'filter[channel_type_id][eq]': z
          .enum(['webhook', 'sms', 'email', 'voice'])
          .meta({ examples: ['webhook'] })
          .exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ data: NotificationChannelSchema.exactOptional() })),
            },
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
            'application/json': {
              schema: resolver(z.object({ data: NotificationChannelSchema.exactOptional() })),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
            'application/json': {
              schema: resolver(z.object({ data: NotificationChannelSchema.exactOptional() })),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
            'application/json': {
              schema: resolver(z.object({ data: NotificationChannelSchema.exactOptional() })),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', NotificationChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
