import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotificationCountResponse,
  NotificationThreadResponse,
  NotificationThreadListResponse,
  ErrorResponse,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      operationId: 'notifyGetList',
      responses: { '200': NotificationThreadListResponse },
      summary: "List users's notification threads",
      tags: ['notification'],
    }),
    validator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        'status-types': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'subject-type': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['issue', 'pull', 'commit', 'repository'])),
          )
          .exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications',
    describeRoute({
      operationId: 'notifyReadList',
      responses: { '205': NotificationThreadListResponse },
      summary: 'Mark notification threads as read, pinned or unread',
      tags: ['notification'],
    }),
    validator(
      'query',
      z.object({
        last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
        all: z.string().exactOptional(),
        'status-types': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'to-status': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/new',
    describeRoute({
      operationId: 'notifyNewAvailable',
      responses: { '200': NotificationCountResponse },
      summary: 'Check if unread notifications exist',
      tags: ['notification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/threads/:id',
    describeRoute({
      operationId: 'notifyGetThread',
      responses: { '200': NotificationThreadResponse, default: ErrorResponse },
      summary: 'Get notification thread by ID',
      tags: ['notification'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/threads/:id',
    describeRoute({
      operationId: 'notifyReadThread',
      responses: { '205': NotificationThreadResponse, default: ErrorResponse },
      summary: 'Mark notification thread as read by ID',
      tags: ['notification'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ 'to-status': z.string().default('read').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
