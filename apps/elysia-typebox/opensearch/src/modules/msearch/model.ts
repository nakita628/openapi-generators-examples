import { t, type UnwrapSchema } from 'elysia'

export const MsearchModel = {
  msearch0Query: t.Object({
    allow_partial_results: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  msearch1Query: t.Object({
    allow_partial_results: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  msearchTemplate0Query: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  msearchTemplate1Query: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  msearch2Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  msearch2Query: t.Object({
    allow_partial_results: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  msearch3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  msearch3Query: t.Object({
    allow_partial_results: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  msearchTemplate2Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  msearchTemplate2Query: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  msearchTemplate3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  msearchTemplate3Query: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
} as const

export type MsearchModel = {
  [k in keyof typeof MsearchModel]: UnwrapSchema<(typeof MsearchModel)[k]>
}
