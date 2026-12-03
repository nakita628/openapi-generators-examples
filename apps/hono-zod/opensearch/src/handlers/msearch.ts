import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const msearchHandler = new Hono()
  .get(
    '/_msearch',
    sValidator(
      'query',
      z.object({
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_msearch',
    sValidator(
      'query',
      z.object({
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_msearch/template',
    sValidator(
      'query',
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_msearch/template',
    sValidator(
      'query',
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
