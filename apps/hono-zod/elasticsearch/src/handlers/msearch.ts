import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIndexNameSchema,
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
} from '../components'

export const msearchHandler = new Hono()
  .get(
    '/_msearch',
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_named_queries_score: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_msearch',
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_named_queries_score: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchRequestItemSchema)),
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
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchTemplateRequestItemSchema)),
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
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchTemplateRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
