import { t, type UnwrapSchema } from 'elysia'
import {
  IndicesResolveClusterResolveClusterInfoSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
} from '../../components/schemas'

export const ResolveModel = {
  indicesResolveClusterQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
  indicesResolveClusterResponse200: t.Record(
    t.String(),
    IndicesResolveClusterResolveClusterInfoSchema,
  ),
  indicesResolveCluster1Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  indicesResolveCluster1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
  indicesResolveCluster1Response200: t.Record(
    t.String(),
    IndicesResolveClusterResolveClusterInfoSchema,
  ),
  indicesResolveIndexParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  indicesResolveIndexQuery: t.Object({
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    mode: t.Optional(
      t.Union([
        t.UnionEnum(['standard', 'time_series', 'logsdb', 'lookup'], { default: undefined }),
        t.Array(
          t.UnionEnum(['standard', 'time_series', 'logsdb', 'lookup'], { default: undefined }),
        ),
      ]),
    ),
  }),
  indicesResolveIndexBody: t.Object({}),
  indicesResolveIndexResponse200: t.Object({
    indices: t.Array(IndicesResolveIndexResolveIndexItemSchema),
    aliases: t.Array(IndicesResolveIndexResolveIndexAliasItemSchema),
    data_streams: t.Array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
  }),
  indicesResolveIndex1Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  indicesResolveIndex1Query: t.Object({
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    mode: t.Optional(
      t.Union([
        t.UnionEnum(['standard', 'time_series', 'logsdb', 'lookup'], { default: undefined }),
        t.Array(
          t.UnionEnum(['standard', 'time_series', 'logsdb', 'lookup'], { default: undefined }),
        ),
      ]),
    ),
  }),
  indicesResolveIndex1Body: t.Object({}),
  indicesResolveIndex1Response200: t.Object({
    indices: t.Array(IndicesResolveIndexResolveIndexItemSchema),
    aliases: t.Array(IndicesResolveIndexResolveIndexAliasItemSchema),
    data_streams: t.Array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
  }),
} as const

export type ResolveModel = {
  [k in keyof typeof ResolveModel]: UnwrapSchema<(typeof ResolveModel)[k]>
}
