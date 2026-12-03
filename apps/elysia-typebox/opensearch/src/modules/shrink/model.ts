import { t, type UnwrapSchema } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonIndexNameSchema,
  IndicesCommonAliasSchema,
} from '../../components/schemas'

export const ShrinkModel = {
  indicesShrink1Params: t.Object({ alias: t.String(), target: t.String() }),
  indicesShrink1Query: t.Object({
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
  indicesShrink1Body: t.Object(
    {
      aliases: t.Optional(
        t.Record(t.String(), IndicesCommonAliasSchema, {
          description: 'The key is the alias name.\nIndex alias names support date math.',
        }),
      ),
      settings: t.Optional(
        t.Object({}, { description: 'Configuration options for the target index.' }),
      ),
    },
    { description: 'The configuration for the target index (`settings` and `aliases`)' },
  ),
  indicesShrink1Response200: t.Intersect([
    CommonAcknowledgedResponseBaseSchema,
    t.Object({ shards_acknowledged: t.Boolean(), index: CommonIndexNameSchema }),
  ]),
  indicesShrink0Params: t.Object({ alias: t.String(), target: t.String() }),
  indicesShrink0Query: t.Object({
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
  indicesShrink0Body: t.Object(
    {
      aliases: t.Optional(
        t.Record(t.String(), IndicesCommonAliasSchema, {
          description: 'The key is the alias name.\nIndex alias names support date math.',
        }),
      ),
      settings: t.Optional(
        t.Object({}, { description: 'Configuration options for the target index.' }),
      ),
    },
    { description: 'The configuration for the target index (`settings` and `aliases`)' },
  ),
  indicesShrink0Response200: t.Intersect([
    CommonAcknowledgedResponseBaseSchema,
    t.Object({ shards_acknowledged: t.Boolean(), index: CommonIndexNameSchema }),
  ]),
} as const

export type ShrinkModel = { [k in keyof typeof ShrinkModel]: UnwrapSchema<(typeof ShrinkModel)[k]> }
