import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          filter: Schema.optionalKey(Schema.Struct({})),
          filter_gt: Schema.optionalKey(Schema.Struct({})),
          filter_gteq: Schema.optionalKey(Schema.Struct({})),
          filter_like: Schema.optionalKey(Schema.Struct({})),
          filter_lt: Schema.optionalKey(Schema.Struct({})),
          filter_lteq: Schema.optionalKey(Schema.Struct({})),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          automation: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation: Schema.Literals([
            'create_folder',
            'request_file',
            'request_move',
            'copy_newest_file',
            'delete_file',
            'copy_file',
            'move_file',
            'as2_send',
            'run_sync',
          ]).annotate({ description: 'Automation type', jsonSchemaExamples: ['create_folder'] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description for the this Automation.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          destination: Schema.optionalKey(
            Schema.String.annotate({
              description: 'DEPRECATED: Destination Path. Use `destinations` instead.',
            }),
          ),
          destination_replace_from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
            }),
          ),
          destination_replace_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
            }),
          ),
          destinations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'A list of String destination paths or Hash of folder_path and optional file_path.',
              jsonSchemaExamples: [
                [
                  'folder_a/file_a.txt',
                  { file_path: 'file_b.txt', folder_path: 'folder_b' },
                  { folder_path: 'folder_c' },
                ],
              ],
            }),
          ),
          disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'If true, this automation will not run.',
                jsonSchemaExamples: [true],
              }),
          ),
          group_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            }),
          ),
          interval: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
              jsonSchemaExamples: ['year'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name for this automation.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path on which this Automation runs.  Supports globs.',
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Custom schedule for running this automation.',
              jsonSchemaExamples: [
                {
                  days_of_week: [0, 1, 3],
                  time_zone: 'Eastern Time (US & Canada)',
                  times_of_day: ['7:30', '11:30'],
                },
              ],
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({ description: 'Source Path', jsonSchemaExamples: ['source'] }),
          ),
          sync_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            }),
          ),
          trigger: Schema.optionalKey(
            Schema.Literals([
              'realtime',
              'daily',
              'custom_schedule',
              'webhook',
              'email',
              'action',
            ]).annotate({
              description:
                'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
              jsonSchemaExamples: ['realtime'],
            }),
          ),
          trigger_actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
              jsonSchemaExamples: [['create']],
            }),
          ),
          user_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A Hash of attributes specific to the automation type.',
              jsonSchemaExamples: [{ limit: '1' }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation: Schema.optionalKey(
            Schema.Literals([
              'create_folder',
              'request_file',
              'request_move',
              'copy_newest_file',
              'delete_file',
              'copy_file',
              'move_file',
              'as2_send',
              'run_sync',
            ]).annotate({ description: 'Automation type', jsonSchemaExamples: ['create_folder'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description for the this Automation.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          destination: Schema.optionalKey(
            Schema.String.annotate({
              description: 'DEPRECATED: Destination Path. Use `destinations` instead.',
            }),
          ),
          destination_replace_from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
            }),
          ),
          destination_replace_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
            }),
          ),
          destinations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'A list of String destination paths or Hash of folder_path and optional file_path.',
              jsonSchemaExamples: [
                [
                  'folder_a/file_a.txt',
                  { file_path: 'file_b.txt', folder_path: 'folder_b' },
                  { folder_path: 'folder_c' },
                ],
              ],
            }),
          ),
          disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'If true, this automation will not run.',
                jsonSchemaExamples: [true],
              }),
          ),
          group_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            }),
          ),
          interval: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
              jsonSchemaExamples: ['year'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name for this automation.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path on which this Automation runs.  Supports globs.',
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Custom schedule for running this automation.',
              jsonSchemaExamples: [
                {
                  days_of_week: [0, 1, 3],
                  time_zone: 'Eastern Time (US & Canada)',
                  times_of_day: ['7:30', '11:30'],
                },
              ],
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({ description: 'Source Path', jsonSchemaExamples: ['source'] }),
          ),
          sync_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            }),
          ),
          trigger: Schema.optionalKey(
            Schema.Literals([
              'realtime',
              'daily',
              'custom_schedule',
              'webhook',
              'email',
              'action',
            ]).annotate({
              description:
                'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
              jsonSchemaExamples: ['realtime'],
            }),
          ),
          trigger_actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
              jsonSchemaExamples: [['create']],
            }),
          ),
          user_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A Hash of attributes specific to the automation type.',
              jsonSchemaExamples: [{ limit: '1' }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
