import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotificationProfileSchema,
  PaginationMetaSchema,
  GenericErrorResponseResponse,
} from '../components'

export const notificationProfilesHandler = new Hono()
  .get(
    '/notification_profiles',
    describeRoute({
      description: 'Returns a list of your notifications profiles.',
      operationId: 'findNotificationsProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.array(NotificationProfileSchema),
                    meta: PaginationMetaSchema,
                  }),
                ),
              ),
            },
          },
          description: 'Returns a list of notification profiles.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'List all Notifications Profiles',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification_profiles',
    describeRoute({
      description: 'Create a notification profile.',
      operationId: 'createNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationProfileSchema }))),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a notification profile',
      tags: ['Notifications'],
    }),
    validator('json', NotificationProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification_profiles/:id',
    describeRoute({
      description: 'Retrieve a notification profile.',
      operationId: 'retrieveNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationProfileSchema }))),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification profile',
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
    '/notification_profiles/:id',
    describeRoute({
      description: 'Delete a notification profile.',
      operationId: 'deleteNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationProfileSchema }))),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification profile',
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
    '/notification_profiles/:id',
    describeRoute({
      description: 'Update a notification profile.',
      operationId: 'updateNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: NotificationProfileSchema }))),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification profile',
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
    validator('json', NotificationProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
