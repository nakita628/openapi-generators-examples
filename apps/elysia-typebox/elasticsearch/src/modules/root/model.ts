import { t, type UnwrapSchema } from 'elysia'
import {
  TypesElasticsearchVersionInfoSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  TypesUuidSchema,
  TypesMappingTypeMappingSchema,
  IndicesTypesAliasSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexStateSchema,
} from '../../components/schemas'

export const RootModel = {
  indicesGetParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesGetQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_defaults: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    features: t.Optional(
      t.Union([
        t.UnionEnum(['aliases', 'mappings', 'settings'], { default: undefined }),
        t.Array(t.UnionEnum(['aliases', 'mappings', 'settings'], { default: undefined })),
      ]),
    ),
  }),
  indicesGetResponse200: t.Record(t.String(), IndicesTypesIndexStateSchema),
  indicesCreateParams: t.Object({ alias: t.String() }),
  indicesCreateQuery: t.Object({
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
  indicesCreateBody: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, { description: 'Aliases for the index.' }),
    ),
    mappings: t.Optional(TypesMappingTypeMappingSchema),
    settings: t.Optional(IndicesTypesIndexSettingsSchema),
  }),
  indicesCreateResponse200: t.Object({
    index: TypesIndexNameSchema,
    shards_acknowledged: t.Boolean(),
    acknowledged: t.Boolean(),
  }),
  indicesDeleteParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesDeleteQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
  }),
  indicesExistsParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesExistsQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_defaults: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(t.Boolean({ default: false })),
  }),
  infoResponse200: t.Object({
    cluster_name: TypesNameSchema,
    cluster_uuid: TypesUuidSchema,
    name: TypesNameSchema,
    tagline: t.String(),
    version: TypesElasticsearchVersionInfoSchema,
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
