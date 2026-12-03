import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'automation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations',
    sValidator(
      'form',
      type({
        automation: type(
          "'create_folder' | 'request_file' | 'request_move' | 'copy_newest_file' | 'delete_file' | 'copy_file' | 'move_file' | 'as2_send' | 'run_sync'",
        ).describe('Automation type'),
        'description?': type('string').describe('Description for the this Automation.'),
        'destination?': type('string').describe(
          'DEPRECATED: Destination Path. Use `destinations` instead.',
        ),
        'destination_replace_from?': type('string').describe(
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
        ),
        'destination_replace_to?': type('string').describe(
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
        ),
        'destinations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'A list of String destination paths or Hash of folder_path and optional file_path.',
          ),
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, this automation will not run.'),
        'group_ids?': type('string').describe(
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
        'interval?': type('string').describe(
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        ),
        'name?': type('string').describe('Name for this automation.'),
        'path?': type('string').describe('Path on which this Automation runs.  Supports globs.'),
        'schedule?': type({}).describe('Custom schedule for running this automation.'),
        'source?': type('string').describe('Source Path'),
        'sync_ids?': type('string').describe(
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
        'trigger?': type(
          "'realtime' | 'daily' | 'custom_schedule' | 'webhook' | 'email' | 'action'",
        ).describe(
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        ),
        'trigger_actions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
          ),
        'user_ids?': type('string').describe(
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
        'value?': type({}).describe('A Hash of attributes specific to the automation type.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'form',
      type({
        'automation?': type(
          "'create_folder' | 'request_file' | 'request_move' | 'copy_newest_file' | 'delete_file' | 'copy_file' | 'move_file' | 'as2_send' | 'run_sync'",
        ).describe('Automation type'),
        'description?': type('string').describe('Description for the this Automation.'),
        'destination?': type('string').describe(
          'DEPRECATED: Destination Path. Use `destinations` instead.',
        ),
        'destination_replace_from?': type('string').describe(
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
        ),
        'destination_replace_to?': type('string').describe(
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
        ),
        'destinations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'A list of String destination paths or Hash of folder_path and optional file_path.',
          ),
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, this automation will not run.'),
        'group_ids?': type('string').describe(
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
        'interval?': type('string').describe(
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        ),
        'name?': type('string').describe('Name for this automation.'),
        'path?': type('string').describe('Path on which this Automation runs.  Supports globs.'),
        'schedule?': type({}).describe('Custom schedule for running this automation.'),
        'source?': type('string').describe('Source Path'),
        'sync_ids?': type('string').describe(
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
        'trigger?': type(
          "'realtime' | 'daily' | 'custom_schedule' | 'webhook' | 'email' | 'action'",
        ).describe(
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        ),
        'trigger_actions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
          ),
        'user_ids?': type('string').describe(
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
        'value?': type({}).describe('A Hash of attributes specific to the automation type.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
