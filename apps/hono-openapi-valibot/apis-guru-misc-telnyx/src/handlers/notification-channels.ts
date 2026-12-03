import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    data: v.array(NotificationChannelSchema),
                    meta: PaginationMetaSchema,
                  }),
                ),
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
        'filter[channel_type_id][eq]': v.optional(
          v.pipe(
            v.picklist(['webhook', 'sms', 'email', 'voice']),
            v.metadata({ examples: ['webhook'] }),
          ),
        ),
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
              schema: resolver(v.partial(v.object({ data: NotificationChannelSchema }))),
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
              schema: resolver(v.partial(v.object({ data: NotificationChannelSchema }))),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification channel',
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
    '/notification_channels/:id',
    describeRoute({
      description: 'Delete a notification channel.',
      operationId: 'deleteNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationChannelSchema }))),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification channel',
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
  .patch(
    '/notification_channels/:id',
    describeRoute({
      description: 'Update a notification channel.',
      operationId: 'updateNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationChannelSchema }))),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification channel',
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
    validator('json', NotificationChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
