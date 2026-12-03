import { t, type UnwrapSchema } from 'elysia'
import {
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
} from '../../components/schemas'

export const ValidateModel = {
  indicesValidateQuery0Query: t.Object({
    all_shards: t.Optional(t.Boolean()),
    allow_no_indices: t.Optional(t.Boolean()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    explain: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
    rewrite: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesValidateQuery0Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'The query definition specified with the Query DSL' },
  ),
  indicesValidateQuery0Response200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(CommonShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
  indicesValidateQuery1Query: t.Object({
    all_shards: t.Optional(t.Boolean()),
    allow_no_indices: t.Optional(t.Boolean()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    explain: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
    rewrite: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesValidateQuery1Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'The query definition specified with the Query DSL' },
  ),
  indicesValidateQuery1Response200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(CommonShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
  indicesValidateQuery2Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesValidateQuery2Query: t.Object({
    all_shards: t.Optional(t.Boolean()),
    allow_no_indices: t.Optional(t.Boolean()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    explain: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
    rewrite: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesValidateQuery2Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'The query definition specified with the Query DSL' },
  ),
  indicesValidateQuery2Response200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(CommonShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
  indicesValidateQuery3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesValidateQuery3Query: t.Object({
    all_shards: t.Optional(t.Boolean()),
    allow_no_indices: t.Optional(t.Boolean()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    explain: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
    rewrite: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesValidateQuery3Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'The query definition specified with the Query DSL' },
  ),
  indicesValidateQuery3Response200: t.Object({
    explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
    _shards: t.Optional(CommonShardStatisticsSchema),
    valid: t.Boolean(),
    error: t.Optional(t.String()),
  }),
} as const

export type ValidateModel = {
  [k in keyof typeof ValidateModel]: UnwrapSchema<(typeof ValidateModel)[k]>
}
