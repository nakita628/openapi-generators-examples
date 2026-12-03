import { t, type UnwrapSchema } from 'elysia'
import {
  TypesShardStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const CountModel = {
  count1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    min_score: t.Optional(t.Number()),
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
    terminate_after: t.Optional(t.Number()),
    q: t.Optional(t.String()),
  }),
  count1Body: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  count1Response200: t.Object({ count: t.Number(), _shards: TypesShardStatisticsSchema }),
  countQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    min_score: t.Optional(t.Number()),
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
    terminate_after: t.Optional(t.Number()),
    q: t.Optional(t.String()),
  }),
  countBody: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  countResponse200: t.Object({ count: t.Number(), _shards: TypesShardStatisticsSchema }),
  count3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  count3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    min_score: t.Optional(t.Number()),
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
    terminate_after: t.Optional(t.Number()),
    q: t.Optional(t.String()),
  }),
  count3Body: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  count3Response200: t.Object({ count: t.Number(), _shards: TypesShardStatisticsSchema }),
  count2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  count2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    min_score: t.Optional(t.Number()),
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
    terminate_after: t.Optional(t.Number()),
    q: t.Optional(t.String()),
  }),
  count2Body: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  count2Response200: t.Object({ count: t.Number(), _shards: TypesShardStatisticsSchema }),
} as const

export type CountModel = { [k in keyof typeof CountModel]: UnwrapSchema<(typeof CountModel)[k]> }
