import { t, type UnwrapSchema } from 'elysia'
import {
  CommonMappingTypeMappingSchema,
  CommonAcknowledgedResponseBaseSchema,
  IndicesCommonAliasSchema,
  IndicesRolloverRolloverConditionsSchema,
} from '../../components/schemas'

export const RolloverModel = {
  indicesRollover0Params: t.Object({
    alias: t.String({ description: 'The name of an index alias.' }),
  }),
  indicesRollover0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    dry_run: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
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
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesRollover0Body: t.Object(
    {
      aliases: t.Optional(
        t.Record(t.String(), IndicesCommonAliasSchema, {
          description: 'Aliases for the target index.\nData streams do not support this parameter.',
        }),
      ),
      conditions: t.Optional(IndicesRolloverRolloverConditionsSchema),
      mappings: t.Optional(CommonMappingTypeMappingSchema),
      settings: t.Optional(
        t.Object(
          {},
          {
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          },
        ),
      ),
    },
    { description: 'The conditions that needs to be met for executing rollover' },
  ),
  indicesRollover0Response200: t.Intersect([
    CommonAcknowledgedResponseBaseSchema,
    t.Object({
      conditions: t.Record(t.String(), t.Boolean()),
      dry_run: t.Boolean(),
      new_index: t.String(),
      old_index: t.String(),
      rolled_over: t.Boolean(),
      shards_acknowledged: t.Boolean(),
    }),
  ]),
  indicesRollover1Params: t.Object({
    alias: t.String({ description: 'The name of an index alias.' }),
    new_index: t.String(),
  }),
  indicesRollover1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    dry_run: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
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
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesRollover1Body: t.Object(
    {
      aliases: t.Optional(
        t.Record(t.String(), IndicesCommonAliasSchema, {
          description: 'Aliases for the target index.\nData streams do not support this parameter.',
        }),
      ),
      conditions: t.Optional(IndicesRolloverRolloverConditionsSchema),
      mappings: t.Optional(CommonMappingTypeMappingSchema),
      settings: t.Optional(
        t.Object(
          {},
          {
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          },
        ),
      ),
    },
    { description: 'The conditions that needs to be met for executing rollover' },
  ),
  indicesRollover1Response200: t.Intersect([
    CommonAcknowledgedResponseBaseSchema,
    t.Object({
      conditions: t.Record(t.String(), t.Boolean()),
      dry_run: t.Boolean(),
      new_index: t.String(),
      old_index: t.String(),
      rolled_over: t.Boolean(),
      shards_acknowledged: t.Boolean(),
    }),
  ]),
} as const

export type RolloverModel = {
  [k in keyof typeof RolloverModel]: UnwrapSchema<(typeof RolloverModel)[k]>
}
