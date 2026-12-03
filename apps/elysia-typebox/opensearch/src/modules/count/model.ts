import { t, type UnwrapSchema } from 'elysia'
import {
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
} from '../../components/schemas'

export const CountModel = {
  count0Query: t.Object({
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
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    min_score: t.Optional(t.Number({ format: 'float' })),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    terminate_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  count0Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'Query to restrict the results specified with the Query DSL (optional)' },
  ),
  count0Response200: t.Object({
    terminated_early: t.Optional(t.Boolean()),
    count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _shards: CommonShardStatisticsSchema,
  }),
  count1Query: t.Object({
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
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    min_score: t.Optional(t.Number({ format: 'float' })),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    terminate_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  count1Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'Query to restrict the results specified with the Query DSL (optional)' },
  ),
  count1Response200: t.Object({
    terminated_early: t.Optional(t.Boolean()),
    count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _shards: CommonShardStatisticsSchema,
  }),
  count2Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  count2Query: t.Object({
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
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    min_score: t.Optional(t.Number({ format: 'float' })),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    terminate_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  count2Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'Query to restrict the results specified with the Query DSL (optional)' },
  ),
  count2Response200: t.Object({
    terminated_early: t.Optional(t.Boolean()),
    count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _shards: CommonShardStatisticsSchema,
  }),
  count3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  count3Query: t.Object({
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
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    min_score: t.Optional(t.Number({ format: 'float' })),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    terminate_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  count3Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'Query to restrict the results specified with the Query DSL (optional)' },
  ),
  count3Response200: t.Object({
    terminated_early: t.Optional(t.Boolean()),
    count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _shards: CommonShardStatisticsSchema,
  }),
} as const

export type CountModel = { [k in keyof typeof CountModel]: UnwrapSchema<(typeof CountModel)[k]> }
