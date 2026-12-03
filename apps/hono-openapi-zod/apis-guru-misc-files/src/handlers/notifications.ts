import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NotificationEntitySchema } from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      description: 'List Notifications',
      operationId: 'GetNotifications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NotificationEntitySchema)) } },
          description: 'A list of Notifications objects.',
          'x-ms-summary': 'A list of Notifications objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Notifications',
      tags: ['notifications'],
    }),
    validator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        group_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        include_ancestors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    describeRoute({
      description: 'Create Notification',
      operationId: 'PostNotifications',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NotificationEntitySchema) } },
          description: 'The Notifications object.',
          'x-ms-summary': 'The Notifications object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Notification',
      tags: ['notifications'],
    }),
    validator(
      'form',
      z.object({
        group_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The ID of the group to notify.  Provide `user_id`, `username` or `group_id`.',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description: 'Custom message to include in notification emails.',
            examples: ['custom notification email message'],
          })
          .exactOptional(),
        notify_on_copy: z
          .stringbool()
          .meta({
            description:
              'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
          })
          .exactOptional(),
        notify_on_delete: z
          .stringbool()
          .meta({
            description: 'Triggers notification when deleting files from this path',
            examples: [true],
          })
          .exactOptional(),
        notify_on_download: z
          .stringbool()
          .meta({
            description: 'Triggers notification when downloading files from this path',
            examples: [true],
          })
          .exactOptional(),
        notify_on_move: z
          .stringbool()
          .meta({
            description: 'Triggers notification when moving files to this path',
            examples: [true],
          })
          .exactOptional(),
        notify_on_upload: z
          .stringbool()
          .meta({
            description: 'Triggers notification when uploading new files to this path',
            examples: [true],
          })
          .exactOptional(),
        notify_user_actions: z
          .stringbool()
          .meta({
            description:
              'If `true` actions initiated by the user will still result in a notification',
          })
          .exactOptional(),
        path: z.string().meta({ description: 'Path' }).exactOptional(),
        recursive: z
          .stringbool()
          .meta({ description: 'If `true`, enable notifications for each subfolder in this path' })
          .exactOptional(),
        send_interval: z
          .string()
          .meta({
            description:
              'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
            examples: ['daily'],
          })
          .exactOptional(),
        trigger_by_share_recipients: z
          .stringbool()
          .meta({
            description: 'Notify when actions are performed by a share recipient?',
            examples: [true],
          })
          .exactOptional(),
        triggering_filenames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'Array of filenames (possibly with wildcards) to match for action path',
            examples: [['*.jpg', 'notify_file.txt']],
          })
          .exactOptional(),
        triggering_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .meta({
            description: 'Only notify on actions made by a member of one of the specified groups',
            examples: [[1]],
          })
          .exactOptional(),
        triggering_user_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .meta({
            description: 'Only notify on actions made one of the specified users',
            examples: [[1]],
          })
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The id of the user to notify. Provide `user_id`, `username` or `group_id`.',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The username of the user to notify.  Provide `user_id`, `username` or `group_id`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    describeRoute({
      description: 'Show Notification',
      operationId: 'GetNotificationsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationEntitySchema) } },
          description: 'The Notifications object.',
          'x-ms-summary': 'The Notifications object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show Notification',
      tags: ['notifications'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    describeRoute({
      description: 'Delete Notification',
      operationId: 'DeleteNotificationsId',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Delete Notification',
      tags: ['notifications'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/:id',
    describeRoute({
      description: 'Update Notification',
      operationId: 'PatchNotificationsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationEntitySchema) } },
          description: 'The Notifications object.',
          'x-ms-summary': 'The Notifications object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Update Notification',
      tags: ['notifications'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        message: z
          .string()
          .meta({
            description: 'Custom message to include in notification emails.',
            examples: ['custom notification email message'],
          })
          .exactOptional(),
        notify_on_copy: z
          .stringbool()
          .meta({
            description:
              'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
          })
          .exactOptional(),
        notify_on_delete: z
          .stringbool()
          .meta({
            description: 'Triggers notification when deleting files from this path',
            examples: [true],
          })
          .exactOptional(),
        notify_on_download: z
          .stringbool()
          .meta({
            description: 'Triggers notification when downloading files from this path',
            examples: [true],
          })
          .exactOptional(),
        notify_on_move: z
          .stringbool()
          .meta({
            description: 'Triggers notification when moving files to this path',
            examples: [true],
          })
          .exactOptional(),
        notify_on_upload: z
          .stringbool()
          .meta({
            description: 'Triggers notification when uploading new files to this path',
            examples: [true],
          })
          .exactOptional(),
        notify_user_actions: z
          .stringbool()
          .meta({
            description:
              'If `true` actions initiated by the user will still result in a notification',
          })
          .exactOptional(),
        recursive: z
          .stringbool()
          .meta({ description: 'If `true`, enable notifications for each subfolder in this path' })
          .exactOptional(),
        send_interval: z
          .string()
          .meta({
            description:
              'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
            examples: ['daily'],
          })
          .exactOptional(),
        trigger_by_share_recipients: z
          .stringbool()
          .meta({
            description: 'Notify when actions are performed by a share recipient?',
            examples: [true],
          })
          .exactOptional(),
        triggering_filenames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'Array of filenames (possibly with wildcards) to match for action path',
            examples: [['*.jpg', 'notify_file.txt']],
          })
          .exactOptional(),
        triggering_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .meta({
            description: 'Only notify on actions made by a member of one of the specified groups',
            examples: [[1]],
          })
          .exactOptional(),
        triggering_user_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .meta({
            description: 'Only notify on actions made one of the specified users',
            examples: [[1]],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
