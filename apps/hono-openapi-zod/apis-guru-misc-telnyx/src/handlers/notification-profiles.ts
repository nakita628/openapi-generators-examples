import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z.array(NotificationProfileSchema).exactOptional(),
                  meta: PaginationMetaSchema.exactOptional(),
                }),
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
              schema: resolver(z.object({ data: NotificationProfileSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: NotificationProfileSchema.exactOptional() })),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
              schema: resolver(z.object({ data: NotificationProfileSchema.exactOptional() })),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
              schema: resolver(z.object({ data: NotificationProfileSchema.exactOptional() })),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', NotificationProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
