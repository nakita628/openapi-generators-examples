import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'data?': type(NotificationProfileSchema).array(),
                  'meta?': PaginationMetaSchema,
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
            'application/json': { schema: resolver(type({ 'data?': NotificationProfileSchema })) },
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
            'application/json': { schema: resolver(type({ 'data?': NotificationProfileSchema })) },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
            'application/json': { schema: resolver(type({ 'data?': NotificationProfileSchema })) },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
            'application/json': { schema: resolver(type({ 'data?': NotificationProfileSchema })) },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', NotificationProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
