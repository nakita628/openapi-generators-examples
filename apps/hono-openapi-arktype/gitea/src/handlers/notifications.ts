import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status-types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subject-type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'issue' | 'pull' | 'commit' | 'repository'").array(),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'last_read_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'all?': 'string',
        'status-types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'to-status?': 'string',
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'to-status?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
