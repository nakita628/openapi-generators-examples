import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  TypesNodeShardSchema,
} from '../../components/schemas'

export const SearchShardsModel = {
  searchShardsQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  searchShardsResponse200: t.Object({
    nodes: t.Record(t.String(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
    shards: t.Array(t.Array(TypesNodeShardSchema)),
    indices: t.Record(t.String(), GlobalSearchShardsShardStoreIndexSchema),
  }),
  searchShards1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  searchShards1Response200: t.Object({
    nodes: t.Record(t.String(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
    shards: t.Array(t.Array(TypesNodeShardSchema)),
    indices: t.Record(t.String(), GlobalSearchShardsShardStoreIndexSchema),
  }),
  searchShards2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  searchShards2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  searchShards2Response200: t.Object({
    nodes: t.Record(t.String(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
    shards: t.Array(t.Array(TypesNodeShardSchema)),
    indices: t.Record(t.String(), GlobalSearchShardsShardStoreIndexSchema),
  }),
  searchShards3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  searchShards3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  searchShards3Response200: t.Object({
    nodes: t.Record(t.String(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
    shards: t.Array(t.Array(TypesNodeShardSchema)),
    indices: t.Record(t.String(), GlobalSearchShardsShardStoreIndexSchema),
  }),
} as const

export type SearchShardsModel = {
  [k in keyof typeof SearchShardsModel]: UnwrapSchema<(typeof SearchShardsModel)[k]>
}
