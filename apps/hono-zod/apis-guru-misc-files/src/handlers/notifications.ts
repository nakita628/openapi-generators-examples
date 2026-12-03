import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
