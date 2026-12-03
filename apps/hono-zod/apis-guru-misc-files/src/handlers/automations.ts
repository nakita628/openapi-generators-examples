import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    sValidator(
      'query',
      z.object({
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
        with_deleted: z.stringbool().exactOptional(),
        automation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations',
    sValidator(
      'form',
      z.object({
        automation: z
          .enum([
            'create_folder',
            'request_file',
            'request_move',
            'copy_newest_file',
            'delete_file',
            'copy_file',
            'move_file',
            'as2_send',
            'run_sync',
          ])
          .meta({ description: 'Automation type', examples: ['create_folder'] }),
        description: z
          .string()
          .meta({ description: 'Description for the this Automation.', examples: ['example'] })
          .exactOptional(),
        destination: z
          .string()
          .meta({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' })
          .exactOptional(),
        destination_replace_from: z
          .string()
          .meta({
            description:
              'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
          })
          .exactOptional(),
        destination_replace_to: z
          .string()
          .meta({
            description:
              'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
          })
          .exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A list of String destination paths or Hash of folder_path and optional file_path.',
            examples: [
              [
                'folder_a/file_a.txt',
                { file_path: 'file_b.txt', folder_path: 'folder_b' },
                { folder_path: 'folder_c' },
              ],
            ],
          })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({ description: 'If true, this automation will not run.', examples: [true] })
          .exactOptional(),
        group_ids: z
          .string()
          .meta({
            description:
              'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          })
          .exactOptional(),
        interval: z
          .string()
          .meta({
            description:
              'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
            examples: ['year'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name for this automation.', examples: ['example'] })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: 'Path on which this Automation runs.  Supports globs.' })
          .exactOptional(),
        schedule: z
          .object({})
          .meta({
            description: 'Custom schedule for running this automation.',
            examples: [
              {
                days_of_week: [0, 1, 3],
                time_zone: 'Eastern Time (US & Canada)',
                times_of_day: ['7:30', '11:30'],
              },
            ],
          })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'Source Path', examples: ['source'] })
          .exactOptional(),
        sync_ids: z
          .string()
          .meta({
            description:
              'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          })
          .exactOptional(),
        trigger: z
          .enum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'])
          .meta({
            description:
              'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
            examples: ['realtime'],
          })
          .exactOptional(),
        trigger_actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
            examples: [['create']],
          })
          .exactOptional(),
        user_ids: z
          .string()
          .meta({
            description:
              'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          })
          .exactOptional(),
        value: z
          .object({})
          .meta({
            description: 'A Hash of attributes specific to the automation type.',
            examples: [{ limit: '1' }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:id',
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
    '/automations/:id',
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
    '/automations/:id',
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
        automation: z
          .enum([
            'create_folder',
            'request_file',
            'request_move',
            'copy_newest_file',
            'delete_file',
            'copy_file',
            'move_file',
            'as2_send',
            'run_sync',
          ])
          .meta({ description: 'Automation type', examples: ['create_folder'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description for the this Automation.', examples: ['example'] })
          .exactOptional(),
        destination: z
          .string()
          .meta({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' })
          .exactOptional(),
        destination_replace_from: z
          .string()
          .meta({
            description:
              'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
          })
          .exactOptional(),
        destination_replace_to: z
          .string()
          .meta({
            description:
              'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
          })
          .exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A list of String destination paths or Hash of folder_path and optional file_path.',
            examples: [
              [
                'folder_a/file_a.txt',
                { file_path: 'file_b.txt', folder_path: 'folder_b' },
                { folder_path: 'folder_c' },
              ],
            ],
          })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({ description: 'If true, this automation will not run.', examples: [true] })
          .exactOptional(),
        group_ids: z
          .string()
          .meta({
            description:
              'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          })
          .exactOptional(),
        interval: z
          .string()
          .meta({
            description:
              'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
            examples: ['year'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name for this automation.', examples: ['example'] })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: 'Path on which this Automation runs.  Supports globs.' })
          .exactOptional(),
        schedule: z
          .object({})
          .meta({
            description: 'Custom schedule for running this automation.',
            examples: [
              {
                days_of_week: [0, 1, 3],
                time_zone: 'Eastern Time (US & Canada)',
                times_of_day: ['7:30', '11:30'],
              },
            ],
          })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'Source Path', examples: ['source'] })
          .exactOptional(),
        sync_ids: z
          .string()
          .meta({
            description:
              'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          })
          .exactOptional(),
        trigger: z
          .enum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'])
          .meta({
            description:
              'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
            examples: ['realtime'],
          })
          .exactOptional(),
        trigger_actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
            examples: [['create']],
          })
          .exactOptional(),
        user_ids: z
          .string()
          .meta({
            description:
              'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          })
          .exactOptional(),
        value: z
          .object({})
          .meta({
            description: 'A Hash of attributes specific to the automation type.',
            examples: [{ limit: '1' }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
