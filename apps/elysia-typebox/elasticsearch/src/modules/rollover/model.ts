import { t, type UnwrapSchema } from 'elysia'
import {
  TypesMappingTypeMappingSchema,
  IndicesTypesAliasSchema,
  IndicesRolloverRolloverConditionsSchema,
} from '../../components/schemas'

export const RolloverModel = {
  indicesRolloverParams: t.Object({ alias: t.String() }),
  indicesRolloverQuery: t.Object({
    dry_run: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    lazy: t.Optional(t.Boolean({ default: false })),
  }),
  indicesRolloverBody: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, {
        description: 'Aliases for the target index.\nData streams do not support this parameter.',
      }),
    ),
    conditions: t.Optional(IndicesRolloverRolloverConditionsSchema),
    mappings: t.Optional(TypesMappingTypeMappingSchema),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Configuration options for the index.\nData streams do not support this parameter.',
      }),
    ),
  }),
  indicesRolloverResponse200: t.Object({
    acknowledged: t.Boolean(),
    conditions: t.Record(t.String(), t.Boolean()),
    dry_run: t.Boolean(),
    new_index: t.String(),
    old_index: t.String(),
    rolled_over: t.Boolean(),
    shards_acknowledged: t.Boolean(),
  }),
  indicesRollover1Params: t.Object({ alias: t.String(), new_index: t.String() }),
  indicesRollover1Query: t.Object({
    dry_run: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    lazy: t.Optional(t.Boolean({ default: false })),
  }),
  indicesRollover1Body: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, {
        description: 'Aliases for the target index.\nData streams do not support this parameter.',
      }),
    ),
    conditions: t.Optional(IndicesRolloverRolloverConditionsSchema),
    mappings: t.Optional(TypesMappingTypeMappingSchema),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Configuration options for the index.\nData streams do not support this parameter.',
      }),
    ),
  }),
  indicesRollover1Response200: t.Object({
    acknowledged: t.Boolean(),
    conditions: t.Record(t.String(), t.Boolean()),
    dry_run: t.Boolean(),
    new_index: t.String(),
    old_index: t.String(),
    rolled_over: t.Boolean(),
    shards_acknowledged: t.Boolean(),
  }),
} as const

export type RolloverModel = {
  [k in keyof typeof RolloverModel]: UnwrapSchema<(typeof RolloverModel)[k]>
}
