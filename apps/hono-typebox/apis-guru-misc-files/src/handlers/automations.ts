import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(Type.Object({})),
        filter: Type.Optional(Type.Object({})),
        filter_gt: Type.Optional(Type.Object({})),
        filter_gteq: Type.Optional(Type.Object({})),
        filter_like: Type.Optional(Type.Object({})),
        filter_lt: Type.Optional(Type.Object({})),
        filter_lteq: Type.Optional(Type.Object({})),
        with_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        automation: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations',
    tbValidator(
      'form',
      Type.Object({
        automation: Type.Union(
          [
            Type.Literal('create_folder'),
            Type.Literal('request_file'),
            Type.Literal('request_move'),
            Type.Literal('copy_newest_file'),
            Type.Literal('delete_file'),
            Type.Literal('copy_file'),
            Type.Literal('move_file'),
            Type.Literal('as2_send'),
            Type.Literal('run_sync'),
          ],
          { description: 'Automation type', examples: ['create_folder'] },
        ),
        description: Type.Optional(
          Type.String({
            description: 'Description for the this Automation.',
            examples: ['example'],
          }),
        ),
        destination: Type.Optional(
          Type.String({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' }),
        ),
        destination_replace_from: Type.Optional(
          Type.String({
            description:
              'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
          }),
        ),
        destination_replace_to: Type.Optional(
          Type.String({
            description:
              'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
          }),
        ),
        destinations: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of String destination paths or Hash of folder_path and optional file_path.',
            examples: [
              [
                'folder_a/file_a.txt',
                { file_path: 'file_b.txt', folder_path: 'folder_b' },
                { folder_path: 'folder_c' },
              ],
            ],
          }),
        ),
        disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        group_ids: Type.Optional(
          Type.String({
            description:
              'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          }),
        ),
        interval: Type.Optional(
          Type.String({
            description:
              'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
            examples: ['year'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name for this automation.', examples: ['example'] }),
        ),
        path: Type.Optional(
          Type.String({ description: 'Path on which this Automation runs.  Supports globs.' }),
        ),
        schedule: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Custom schedule for running this automation.',
              examples: [
                {
                  days_of_week: [0, 1, 3],
                  time_zone: 'Eastern Time (US & Canada)',
                  times_of_day: ['7:30', '11:30'],
                },
              ],
            },
          ),
        ),
        source: Type.Optional(Type.String({ description: 'Source Path', examples: ['source'] })),
        sync_ids: Type.Optional(
          Type.String({
            description:
              'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          }),
        ),
        trigger: Type.Optional(
          Type.Union(
            [
              Type.Literal('realtime'),
              Type.Literal('daily'),
              Type.Literal('custom_schedule'),
              Type.Literal('webhook'),
              Type.Literal('email'),
              Type.Literal('action'),
            ],
            {
              description:
                'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
              examples: ['realtime'],
            },
          ),
        ),
        trigger_actions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
            examples: [['create']],
          }),
        ),
        user_ids: Type.Optional(
          Type.String({
            description:
              'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          }),
        ),
        value: Type.Optional(
          Type.Object(
            {},
            {
              description: 'A Hash of attributes specific to the automation type.',
              examples: [{ limit: '1' }],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        automation: Type.Optional(
          Type.Union(
            [
              Type.Literal('create_folder'),
              Type.Literal('request_file'),
              Type.Literal('request_move'),
              Type.Literal('copy_newest_file'),
              Type.Literal('delete_file'),
              Type.Literal('copy_file'),
              Type.Literal('move_file'),
              Type.Literal('as2_send'),
              Type.Literal('run_sync'),
            ],
            { description: 'Automation type', examples: ['create_folder'] },
          ),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Description for the this Automation.',
            examples: ['example'],
          }),
        ),
        destination: Type.Optional(
          Type.String({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' }),
        ),
        destination_replace_from: Type.Optional(
          Type.String({
            description:
              'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
          }),
        ),
        destination_replace_to: Type.Optional(
          Type.String({
            description:
              'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
          }),
        ),
        destinations: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of String destination paths or Hash of folder_path and optional file_path.',
            examples: [
              [
                'folder_a/file_a.txt',
                { file_path: 'file_b.txt', folder_path: 'folder_b' },
                { folder_path: 'folder_c' },
              ],
            ],
          }),
        ),
        disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        group_ids: Type.Optional(
          Type.String({
            description:
              'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          }),
        ),
        interval: Type.Optional(
          Type.String({
            description:
              'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
            examples: ['year'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name for this automation.', examples: ['example'] }),
        ),
        path: Type.Optional(
          Type.String({ description: 'Path on which this Automation runs.  Supports globs.' }),
        ),
        schedule: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Custom schedule for running this automation.',
              examples: [
                {
                  days_of_week: [0, 1, 3],
                  time_zone: 'Eastern Time (US & Canada)',
                  times_of_day: ['7:30', '11:30'],
                },
              ],
            },
          ),
        ),
        source: Type.Optional(Type.String({ description: 'Source Path', examples: ['source'] })),
        sync_ids: Type.Optional(
          Type.String({
            description:
              'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          }),
        ),
        trigger: Type.Optional(
          Type.Union(
            [
              Type.Literal('realtime'),
              Type.Literal('daily'),
              Type.Literal('custom_schedule'),
              Type.Literal('webhook'),
              Type.Literal('email'),
              Type.Literal('action'),
            ],
            {
              description:
                'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
              examples: ['realtime'],
            },
          ),
        ),
        trigger_actions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
            examples: [['create']],
          }),
        ),
        user_ids: Type.Optional(
          Type.String({
            description:
              'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
          }),
        ),
        value: Type.Optional(
          Type.Object(
            {},
            {
              description: 'A Hash of attributes specific to the automation type.',
              examples: [{ limit: '1' }],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
