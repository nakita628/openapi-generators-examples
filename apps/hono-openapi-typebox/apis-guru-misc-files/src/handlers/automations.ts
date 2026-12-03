import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AutomationEntitySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const automationsHandler = new Hono()
  .get(
    '/automations',
    describeRoute({
      description: 'List Automations',
      operationId: 'GetAutomations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AutomationEntitySchema))),
            },
          },
          description: 'A list of Automations objects.',
          'x-ms-summary': 'A list of Automations objects.',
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
      summary: 'List Automations',
      tags: ['automations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations',
    describeRoute({
      description: 'Create Automation',
      operationId: 'PostAutomations',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationEntitySchema)) },
          },
          description: 'The Automations object.',
          'x-ms-summary': 'The Automations object.',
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
      summary: 'Create Automation',
      tags: ['automations'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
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
            Type.String({
              description: 'DEPRECATED: Destination Path. Use `destinations` instead.',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:id',
    describeRoute({
      description: 'Show Automation',
      operationId: 'GetAutomationsId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationEntitySchema)) },
          },
          description: 'The Automations object.',
          'x-ms-summary': 'The Automations object.',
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
      summary: 'Show Automation',
      tags: ['automations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:id',
    describeRoute({
      description: 'Delete Automation',
      operationId: 'DeleteAutomationsId',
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
      summary: 'Delete Automation',
      tags: ['automations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:id',
    describeRoute({
      description: 'Update Automation',
      operationId: 'PatchAutomationsId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationEntitySchema)) },
          },
          description: 'The Automations object.',
          'x-ms-summary': 'The Automations object.',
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
      summary: 'Update Automation',
      tags: ['automations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
            Type.String({
              description: 'DEPRECATED: Destination Path. Use `destinations` instead.',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
