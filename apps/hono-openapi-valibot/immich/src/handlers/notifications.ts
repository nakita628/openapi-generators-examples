import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotificationDeleteAllDtoSchema,
  NotificationDtoSchema,
  NotificationLevelSchema,
  NotificationTypeSchema,
  NotificationUpdateAllDtoSchema,
  NotificationUpdateDtoSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      description: 'Retrieve a list of notifications.',
      operationId: 'getNotifications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NotificationDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve notifications',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          level: NotificationLevelSchema,
          type: NotificationTypeSchema,
          unread: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications',
    describeRoute({
      description:
        'Update a list of notifications. Allows to bulk-set the read status of notifications.',
      operationId: 'updateNotifications',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update notifications',
      tags: ['Notifications'],
    }),
    validator('json', NotificationUpdateAllDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications',
    describeRoute({
      description: 'Delete a list of notifications at once.',
      operationId: 'deleteNotifications',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete notifications',
      tags: ['Notifications'],
    }),
    validator('json', NotificationDeleteAllDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    describeRoute({
      description: 'Retrieve a specific notification identified by id.',
      operationId: 'getNotification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get a notification',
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    describeRoute({
      description: 'Update a specific notification to set its read status.',
      operationId: 'updateNotification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a notification',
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', NotificationUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    describeRoute({
      description: 'Delete a specific notification.',
      operationId: 'deleteNotification',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a notification',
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
