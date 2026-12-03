import { t, type UnwrapSchema } from 'elysia'
import {
  CoreRankEvalRankEvalMetricSchema,
  CoreRankEvalRankEvalMetricDetailSchema,
  CoreRankEvalRankEvalRequestItemSchema,
} from '../../components/schemas'

export const RankEvalModel = {
  rankEval0Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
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
    ignore_unavailable: t.Optional(t.Boolean()),
    search_type: t.Optional(
      t.Union([
        t.Literal('dfs_query_then_fetch', {
          description:
            'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
        }),
        t.Literal('query_then_fetch', {
          description:
            'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  rankEval0Body: t.Object(
    {
      requests: t.Array(CoreRankEvalRankEvalRequestItemSchema, {
        description: 'A set of typical search requests, together with their provided ratings.',
      }),
      metric: t.Optional(CoreRankEvalRankEvalMetricSchema),
    },
    {
      description:
        'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
    },
  ),
  rankEval0Response200: t.Object({
    metric_score: t.Number({
      format: 'double',
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), CoreRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Object({}),
  }),
  rankEval1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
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
    ignore_unavailable: t.Optional(t.Boolean()),
    search_type: t.Optional(
      t.Union([
        t.Literal('dfs_query_then_fetch', {
          description:
            'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
        }),
        t.Literal('query_then_fetch', {
          description:
            'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  rankEval1Body: t.Object(
    {
      requests: t.Array(CoreRankEvalRankEvalRequestItemSchema, {
        description: 'A set of typical search requests, together with their provided ratings.',
      }),
      metric: t.Optional(CoreRankEvalRankEvalMetricSchema),
    },
    {
      description:
        'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
    },
  ),
  rankEval1Response200: t.Object({
    metric_score: t.Number({
      format: 'double',
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), CoreRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Object({}),
  }),
  rankEval2Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  rankEval2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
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
    ignore_unavailable: t.Optional(t.Boolean()),
    search_type: t.Optional(
      t.Union([
        t.Literal('dfs_query_then_fetch', {
          description:
            'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
        }),
        t.Literal('query_then_fetch', {
          description:
            'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  rankEval2Body: t.Object(
    {
      requests: t.Array(CoreRankEvalRankEvalRequestItemSchema, {
        description: 'A set of typical search requests, together with their provided ratings.',
      }),
      metric: t.Optional(CoreRankEvalRankEvalMetricSchema),
    },
    {
      description:
        'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
    },
  ),
  rankEval2Response200: t.Object({
    metric_score: t.Number({
      format: 'double',
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), CoreRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Object({}),
  }),
  rankEval3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  rankEval3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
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
    ignore_unavailable: t.Optional(t.Boolean()),
    search_type: t.Optional(
      t.Union([
        t.Literal('dfs_query_then_fetch', {
          description:
            'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
        }),
        t.Literal('query_then_fetch', {
          description:
            'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  rankEval3Body: t.Object(
    {
      requests: t.Array(CoreRankEvalRankEvalRequestItemSchema, {
        description: 'A set of typical search requests, together with their provided ratings.',
      }),
      metric: t.Optional(CoreRankEvalRankEvalMetricSchema),
    },
    {
      description:
        'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
    },
  ),
  rankEval3Response200: t.Object({
    metric_score: t.Number({
      format: 'double',
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), CoreRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Object({}),
  }),
} as const

export type RankEvalModel = {
  [k in keyof typeof RankEvalModel]: UnwrapSchema<(typeof RankEvalModel)[k]>
}
