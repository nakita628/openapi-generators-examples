import { t, type UnwrapSchema } from 'elysia'
import { CommonTaskIdSchema } from '../../components/schemas'

export const OpenModel = {
  indicesOpen0Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesOpen0Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    ignore_unavailable: t.Optional(t.Boolean()),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    task_execution_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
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
    wait_for_completion: t.Optional(
      t.Boolean({
        description: 'Should this request wait until the operation has completed before returning.',
        default: true,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesOpen0Response200: t.Union([
    t.Object({ task: t.Optional(CommonTaskIdSchema) }, { additionalProperties: false }),
    t.Object(
      { acknowledged: t.Boolean(), shards_acknowledged: t.Boolean() },
      { additionalProperties: false },
    ),
  ]),
} as const

export type OpenModel = { [k in keyof typeof OpenModel]: UnwrapSchema<(typeof OpenModel)[k]> }
