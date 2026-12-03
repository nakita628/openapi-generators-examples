import { t, type UnwrapSchema } from 'elysia'
import {
  TypesShardStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
} from '../../components/schemas'

export const ValidateModel = {
  indicesValidateQueryQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    all_shards: t.Optional(t.Boolean({ default: false })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    rewrite: t.Optional(t.Boolean({ default: false })),
    q: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  indicesValidateQueryBody: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  indicesValidateQueryResponse200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(TypesShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
  indicesValidateQuery1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    all_shards: t.Optional(t.Boolean({ default: false })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    rewrite: t.Optional(t.Boolean({ default: false })),
    q: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  indicesValidateQuery1Body: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  indicesValidateQuery1Response200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(TypesShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
  indicesValidateQuery2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesValidateQuery2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    all_shards: t.Optional(t.Boolean({ default: false })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    rewrite: t.Optional(t.Boolean({ default: false })),
    q: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  indicesValidateQuery2Body: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  indicesValidateQuery2Response200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(TypesShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
  indicesValidateQuery3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesValidateQuery3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    all_shards: t.Optional(t.Boolean({ default: false })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    rewrite: t.Optional(t.Boolean({ default: false })),
    q: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
  }),
  indicesValidateQuery3Body: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  indicesValidateQuery3Response200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(TypesShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
} as const

export type ValidateModel = {
  [k in keyof typeof ValidateModel]: UnwrapSchema<(typeof ValidateModel)[k]>
}
