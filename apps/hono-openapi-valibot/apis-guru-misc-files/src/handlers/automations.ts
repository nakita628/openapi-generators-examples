import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AutomationEntitySchema } from '../components'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    describeRoute({
      description: 'List Automations',
      operationId: 'GetAutomations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AutomationEntitySchema)) } },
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
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          with_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          automation: v.string(),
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
          content: { 'application/json': { schema: resolver(AutomationEntitySchema) } },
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
      v.object({
        automation: v.pipe(
          v.picklist([
            'create_folder',
            'request_file',
            'request_move',
            'copy_newest_file',
            'delete_file',
            'copy_file',
            'move_file',
            'as2_send',
            'run_sync',
          ]),
          v.description('Automation type'),
          v.metadata({ examples: ['create_folder'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description for the this Automation.'),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        destination: v.optional(
          v.pipe(
            v.string(),
            v.description('DEPRECATED: Destination Path. Use `destinations` instead.'),
          ),
        ),
        destination_replace_from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
            ),
          ),
        ),
        destination_replace_to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
            ),
          ),
        ),
        destinations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'A list of String destination paths or Hash of folder_path and optional file_path.',
            ),
            v.metadata({
              examples: [
                [
                  'folder_a/file_a.txt',
                  { file_path: 'file_b.txt', folder_path: 'folder_b' },
                  { folder_path: 'folder_c' },
                ],
              ],
            }),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If true, this automation will not run.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        group_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            ),
          ),
        ),
        interval: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
            ),
            v.metadata({ examples: ['year'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name for this automation.'),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        path: v.optional(
          v.pipe(v.string(), v.description('Path on which this Automation runs.  Supports globs.')),
        ),
        schedule: v.optional(
          v.pipe(
            v.object({}),
            v.description('Custom schedule for running this automation.'),
            v.metadata({
              examples: [
                {
                  days_of_week: [0, 1, 3],
                  time_zone: 'Eastern Time (US & Canada)',
                  times_of_day: ['7:30', '11:30'],
                },
              ],
            }),
          ),
        ),
        source: v.optional(
          v.pipe(v.string(), v.description('Source Path'), v.metadata({ examples: ['source'] })),
        ),
        sync_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            ),
          ),
        ),
        trigger: v.optional(
          v.pipe(
            v.picklist(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action']),
            v.description(
              'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
            ),
            v.metadata({ examples: ['realtime'] }),
          ),
        ),
        trigger_actions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
            ),
            v.metadata({ examples: [['create']] }),
          ),
        ),
        user_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.object({}),
            v.description('A Hash of attributes specific to the automation type.'),
            v.metadata({ examples: [{ limit: '1' }] }),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(AutomationEntitySchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(AutomationEntitySchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          automation: v.pipe(
            v.picklist([
              'create_folder',
              'request_file',
              'request_move',
              'copy_newest_file',
              'delete_file',
              'copy_file',
              'move_file',
              'as2_send',
              'run_sync',
            ]),
            v.description('Automation type'),
            v.metadata({ examples: ['create_folder'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('Description for the this Automation.'),
            v.metadata({ examples: ['example'] }),
          ),
          destination: v.pipe(
            v.string(),
            v.description('DEPRECATED: Destination Path. Use `destinations` instead.'),
          ),
          destination_replace_from: v.pipe(
            v.string(),
            v.description(
              'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
            ),
          ),
          destination_replace_to: v.pipe(
            v.string(),
            v.description(
              'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
            ),
          ),
          destinations: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'A list of String destination paths or Hash of folder_path and optional file_path.',
            ),
            v.metadata({
              examples: [
                [
                  'folder_a/file_a.txt',
                  { file_path: 'file_b.txt', folder_path: 'folder_b' },
                  { folder_path: 'folder_c' },
                ],
              ],
            }),
          ),
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If true, this automation will not run.'),
            v.metadata({ examples: [true] }),
          ),
          group_ids: v.pipe(
            v.string(),
            v.description(
              'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            ),
          ),
          interval: v.pipe(
            v.string(),
            v.description(
              'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
            ),
            v.metadata({ examples: ['year'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name for this automation.'),
            v.metadata({ examples: ['example'] }),
          ),
          path: v.pipe(
            v.string(),
            v.description('Path on which this Automation runs.  Supports globs.'),
          ),
          schedule: v.pipe(
            v.object({}),
            v.description('Custom schedule for running this automation.'),
            v.metadata({
              examples: [
                {
                  days_of_week: [0, 1, 3],
                  time_zone: 'Eastern Time (US & Canada)',
                  times_of_day: ['7:30', '11:30'],
                },
              ],
            }),
          ),
          source: v.pipe(
            v.string(),
            v.description('Source Path'),
            v.metadata({ examples: ['source'] }),
          ),
          sync_ids: v.pipe(
            v.string(),
            v.description(
              'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            ),
          ),
          trigger: v.pipe(
            v.picklist(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action']),
            v.description(
              'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
            ),
            v.metadata({ examples: ['realtime'] }),
          ),
          trigger_actions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
            ),
            v.metadata({ examples: [['create']] }),
          ),
          user_ids: v.pipe(
            v.string(),
            v.description(
              'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
            ),
          ),
          value: v.pipe(
            v.object({}),
            v.description('A Hash of attributes specific to the automation type.'),
            v.metadata({ examples: [{ limit: '1' }] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
