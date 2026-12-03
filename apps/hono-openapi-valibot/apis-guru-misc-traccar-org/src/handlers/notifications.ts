import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NotificationSchema, NotificationTypeSchema } from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      description: 'Without params, it returns a list of Notifications the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NotificationSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Notifications',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          groupId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          refresh: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(NotificationTypeSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
