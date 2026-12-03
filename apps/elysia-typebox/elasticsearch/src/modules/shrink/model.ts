import { t, type UnwrapSchema } from 'elysia'
import { TypesIndexNameSchema, IndicesTypesAliasSchema } from '../../components/schemas'

export const ShrinkModel = {
  indicesShrinkParams: t.Object({ alias: t.String(), target: t.String() }),
  indicesShrinkQuery: t.Object({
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
  }),
  indicesShrinkBody: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, {
        description: 'The key is the alias name.\nIndex alias names support date math.',
      }),
    ),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Configuration options for the target index.',
      }),
    ),
  }),
  indicesShrinkResponse200: t.Object({
    acknowledged: t.Boolean(),
    shards_acknowledged: t.Boolean(),
    index: TypesIndexNameSchema,
  }),
  indicesShrink1Params: t.Object({ alias: t.String(), target: t.String() }),
  indicesShrink1Query: t.Object({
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
  }),
  indicesShrink1Body: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, {
        description: 'The key is the alias name.\nIndex alias names support date math.',
      }),
    ),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Configuration options for the target index.',
      }),
    ),
  }),
  indicesShrink1Response200: t.Object({
    acknowledged: t.Boolean(),
    shards_acknowledged: t.Boolean(),
    index: TypesIndexNameSchema,
  }),
} as const

export type ShrinkModel = { [k in keyof typeof ShrinkModel]: UnwrapSchema<(typeof ShrinkModel)[k]> }
