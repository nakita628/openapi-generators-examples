import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NotificationSchema, NotificationTypeSchema } from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      description: 'Without params, it returns a list of Notifications the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NotificationSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Notifications',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Notification',
      tags: ['Notifications'],
    }),
    validator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/test',
    describeRoute({
      responses: {
        '204': { content: {}, description: 'Successful sending' },
        '400': { content: {}, description: 'Could happen if sending has failed' },
      },
      summary: 'Send test notification to current user via Email and SMS',
      tags: ['Notifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/types',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NotificationTypeSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of available Notification types',
      tags: ['Notifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
