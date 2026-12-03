import { t, type UnwrapSchema } from 'elysia'
import {
  CommonBulkByScrollResponseBaseSchema,
  CommonConflictsSchema,
  CommonScriptSchema,
  CommonTaskIdSchema,
  CoreReindexDestinationSchema,
  CoreReindexSourceSchema,
  CoreReindexRethrottleReindexNodeSchema,
} from '../../components/schemas'

export const ReindexModel = {
  reindex0Query: t.Object({
    max_docs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of documents to process. By default, all documents.',
      }),
    ),
    refresh: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether to refresh the affected shards immediately.' }),
        t.Literal('false', { description: 'Do not refresh the affected shards.' }),
        t.Literal('true', { description: 'Refresh the affected shards immediately.' }),
        t.Literal('wait_for', {
          description: 'Wait for the changes to become visible before replying.',
        }),
      ]),
    ),
    requests_per_second: t.Optional(t.Number({ format: 'float', default: 0 })),
    require_alias: t.Optional(t.Boolean()),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    slices: t.Optional(
      t.Union(
        [
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'count',
            description: 'The number of slices to use.',
          }),
          t.Literal('auto', { description: 'Automatically determine the number of slices.' }),
        ],
        { description: 'The slice configuration used to parallelize a process.' },
      ),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union(
        [
          t.Union(
            [t.Integer({ maximum: 9007199254740991 }), t.String({ pattern: '^[+-]?\\d+$' })],
            { title: 'count', description: 'The number of active shards to wait for.' },
          ),
          t.Union(
            [t.Literal('all', { description: 'Wait for all shards to be active.' }), t.Null()],
            { title: 'option', description: 'Determines how many shards to wait for.' },
          ),
        ],
        {
          description:
            'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
        },
      ),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  reindex0Body: t.Object(
    {
      conflicts: t.Optional(CommonConflictsSchema),
      dest: CoreReindexDestinationSchema,
      max_docs: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The maximum number of documents to reindex.',
        }),
      ),
      script: t.Optional(CommonScriptSchema),
      size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      source: CoreReindexSourceSchema,
    },
    {
      description:
        'The search definition using the Query DSL and the prototype for the index request.',
    },
  ),
  reindex0Response200: t.Union([
    CommonBulkByScrollResponseBaseSchema,
    t.Object({ task: t.Optional(CommonTaskIdSchema) }),
  ]),
  reindexRethrottle0Params: t.Object({
    task_id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  reindexRethrottle0Query: t.Object({
    requests_per_second: t.Optional(t.Number({ format: 'float' })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  reindexRethrottle0Response200: t.Object({
    nodes: t.Record(t.String(), CoreReindexRethrottleReindexNodeSchema),
  }),
} as const

export type ReindexModel = {
  [k in keyof typeof ReindexModel]: UnwrapSchema<(typeof ReindexModel)[k]>
}
