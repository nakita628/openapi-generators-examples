import { t, type UnwrapSchema } from 'elysia'
import { TypesIndexNameSchema, IndicesTypesAliasSchema } from '../../components/schemas'

export const CloneModel = {
  indicesCloneParams: t.Object({ alias: t.String(), target: t.String() }),
  indicesCloneQuery: t.Object({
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
  indicesCloneBody: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, {
        description: 'Aliases for the resulting index.',
      }),
    ),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Configuration options for the target index.',
      }),
    ),
  }),
  indicesCloneResponse200: t.Object({
    acknowledged: t.Boolean(),
    index: TypesIndexNameSchema,
    shards_acknowledged: t.Boolean(),
  }),
  indicesClone1Params: t.Object({ alias: t.String(), target: t.String() }),
  indicesClone1Query: t.Object({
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
  indicesClone1Body: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, {
        description: 'Aliases for the resulting index.',
      }),
    ),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Configuration options for the target index.',
      }),
    ),
  }),
  indicesClone1Response200: t.Object({
    acknowledged: t.Boolean(),
    index: TypesIndexNameSchema,
    shards_acknowledged: t.Boolean(),
  }),
} as const

export type CloneModel = { [k in keyof typeof CloneModel]: UnwrapSchema<(typeof CloneModel)[k]> }
