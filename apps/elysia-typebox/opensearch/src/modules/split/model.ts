import { t, type UnwrapSchema } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonIndexNameSchema,
  IndicesCommonAliasSchema,
} from '../../components/schemas'

export const SplitModel = {
  indicesSplit1Params: t.Object({ alias: t.String(), target: t.String() }),
  indicesSplit1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    copy_settings: t.Optional(
      t.Boolean({
        description: 'whether or not to copy settings from the source index.',
        default: false,
      }),
    ),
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
  indicesSplit1Body: t.Object(
    {
      aliases: t.Optional(
        t.Record(t.String(), IndicesCommonAliasSchema, {
          description: 'Aliases for the resulting index.',
        }),
      ),
      settings: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          description: 'Configuration options for the target index.',
        }),
      ),
    },
    { description: 'The configuration for the target index (`settings` and `aliases`)' },
  ),
  indicesSplit1Response200: t.Intersect([
    CommonAcknowledgedResponseBaseSchema,
    t.Object({ shards_acknowledged: t.Boolean(), index: CommonIndexNameSchema }),
  ]),
  indicesSplit0Params: t.Object({ alias: t.String(), target: t.String() }),
  indicesSplit0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    copy_settings: t.Optional(
      t.Boolean({
        description: 'whether or not to copy settings from the source index.',
        default: false,
      }),
    ),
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
  indicesSplit0Body: t.Object(
    {
      aliases: t.Optional(
        t.Record(t.String(), IndicesCommonAliasSchema, {
          description: 'Aliases for the resulting index.',
        }),
      ),
      settings: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          description: 'Configuration options for the target index.',
        }),
      ),
    },
    { description: 'The configuration for the target index (`settings` and `aliases`)' },
  ),
  indicesSplit0Response200: t.Intersect([
    CommonAcknowledgedResponseBaseSchema,
    t.Object({ shards_acknowledged: t.Boolean(), index: CommonIndexNameSchema }),
  ]),
} as const

export type SplitModel = { [k in keyof typeof SplitModel]: UnwrapSchema<(typeof SplitModel)[k]> }
