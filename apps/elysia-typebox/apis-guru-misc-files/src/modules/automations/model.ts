import { t, type UnwrapSchema } from 'elysia'
import { AutomationEntitySchema } from '../../components/schemas'

export const AutomationsModel = {
  GetAutomationsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    with_deleted: t.Optional(t.Boolean()),
    automation: t.Optional(t.String()),
  }),
  GetAutomationsResponse200: t.Array(AutomationEntitySchema),
  PostAutomationsBody: t.Form({
    automation: t.UnionEnum(
      [
        'create_folder',
        'request_file',
        'request_move',
        'copy_newest_file',
        'delete_file',
        'copy_file',
        'move_file',
        'as2_send',
        'run_sync',
      ],
      { example: 'create_folder', description: 'Automation type', default: undefined },
    ),
    description: t.Optional(
      t.String({ example: 'example', description: 'Description for the this Automation.' }),
    ),
    destination: t.Optional(
      t.String({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' }),
    ),
    destination_replace_from: t.Optional(
      t.String({
        description:
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      }),
    ),
    destination_replace_to: t.Optional(
      t.String({
        description:
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      }),
    ),
    destinations: t.Optional(
      t.ArrayQuery(t.String(), {
        example: [
          'folder_a/file_a.txt',
          { file_path: 'file_b.txt', folder_path: 'folder_b' },
          { folder_path: 'folder_c' },
        ],
        description:
          'A list of String destination paths or Hash of folder_path and optional file_path.',
      }),
    ),
    disabled: t.Optional(
      t.BooleanString({ example: true, description: 'If true, this automation will not run.' }),
    ),
    group_ids: t.Optional(
      t.String({
        description:
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      }),
    ),
    interval: t.Optional(
      t.String({
        example: 'year',
        description:
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
      }),
    ),
    name: t.Optional(t.String({ example: 'example', description: 'Name for this automation.' })),
    path: t.Optional(
      t.String({ description: 'Path on which this Automation runs.  Supports globs.' }),
    ),
    schedule: t.Optional(
      t.Form(
        {},
        {
          example: {
            days_of_week: [0, 1, 3],
            time_zone: 'Eastern Time (US & Canada)',
            times_of_day: ['7:30', '11:30'],
          },
          description: 'Custom schedule for running this automation.',
        },
      ),
    ),
    source: t.Optional(t.String({ example: 'source', description: 'Source Path' })),
    sync_ids: t.Optional(
      t.String({
        description:
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      }),
    ),
    trigger: t.Optional(
      t.UnionEnum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'], {
        example: 'realtime',
        description:
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        default: undefined,
      }),
    ),
    trigger_actions: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['create'],
        description:
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
      }),
    ),
    user_ids: t.Optional(
      t.String({
        description:
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      }),
    ),
    value: t.Optional(
      t.Form(
        {},
        {
          example: { limit: '1' },
          description: 'A Hash of attributes specific to the automation type.',
        },
      ),
    ),
  }),
  GetAutomationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteAutomationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchAutomationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchAutomationsIdBody: t.Form({
    automation: t.Optional(
      t.UnionEnum(
        [
          'create_folder',
          'request_file',
          'request_move',
          'copy_newest_file',
          'delete_file',
          'copy_file',
          'move_file',
          'as2_send',
          'run_sync',
        ],
        { example: 'create_folder', description: 'Automation type', default: undefined },
      ),
    ),
    description: t.Optional(
      t.String({ example: 'example', description: 'Description for the this Automation.' }),
    ),
    destination: t.Optional(
      t.String({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' }),
    ),
    destination_replace_from: t.Optional(
      t.String({
        description:
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      }),
    ),
    destination_replace_to: t.Optional(
      t.String({
        description:
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      }),
    ),
    destinations: t.Optional(
      t.ArrayQuery(t.String(), {
        example: [
          'folder_a/file_a.txt',
          { file_path: 'file_b.txt', folder_path: 'folder_b' },
          { folder_path: 'folder_c' },
        ],
        description:
          'A list of String destination paths or Hash of folder_path and optional file_path.',
      }),
    ),
    disabled: t.Optional(
      t.BooleanString({ example: true, description: 'If true, this automation will not run.' }),
    ),
    group_ids: t.Optional(
      t.String({
        description:
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      }),
    ),
    interval: t.Optional(
      t.String({
        example: 'year',
        description:
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
      }),
    ),
    name: t.Optional(t.String({ example: 'example', description: 'Name for this automation.' })),
    path: t.Optional(
      t.String({ description: 'Path on which this Automation runs.  Supports globs.' }),
    ),
    schedule: t.Optional(
      t.Form(
        {},
        {
          example: {
            days_of_week: [0, 1, 3],
            time_zone: 'Eastern Time (US & Canada)',
            times_of_day: ['7:30', '11:30'],
          },
          description: 'Custom schedule for running this automation.',
        },
      ),
    ),
    source: t.Optional(t.String({ example: 'source', description: 'Source Path' })),
    sync_ids: t.Optional(
      t.String({
        description:
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      }),
    ),
    trigger: t.Optional(
      t.UnionEnum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'], {
        example: 'realtime',
        description:
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        default: undefined,
      }),
    ),
    trigger_actions: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['create'],
        description:
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
      }),
    ),
    user_ids: t.Optional(
      t.String({
        description:
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      }),
    ),
    value: t.Optional(
      t.Form(
        {},
        {
          example: { limit: '1' },
          description: 'A Hash of attributes specific to the automation type.',
        },
      ),
    ),
  }),
} as const

export type AutomationsModel = {
  [k in keyof typeof AutomationsModel]: UnwrapSchema<(typeof AutomationsModel)[k]>
}
