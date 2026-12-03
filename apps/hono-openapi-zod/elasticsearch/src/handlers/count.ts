import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesQueryDslQueryContainerSchema,
  TypesQueryDslOperatorSchema,
  TypesExpandWildcardSchema,
  Count200Response,
} from '../components'

export const countHandler = new Hono()
  .get(
    '/_count',
    describeRoute({
      tags: ['search'],
      summary: 'Count search results',
      description:
        'Get the number of documents matching a query.\n\nThe query can be provided either by using a simple query string as a parameter, or by defining Query DSL within the request body.\nThe query is optional. When no query is provided, the API uses `match_all` to count all the documents.\n\nThe count API supports multi-target syntax. You can run a single count API search across multiple data streams and indices.\n\nThe operation is broadcast across all shards.\nFor each shard ID group, a replica is chosen and the search is run against it.\nThis means that replicas increase the scalability of the count.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'count-1',
      responses: { '200': Count200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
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
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        preference: z.string().exactOptional(),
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
        stats: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.string(),
          ])
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_count',
    describeRoute({
      tags: ['search'],
      summary: 'Count search results',
      description:
        'Get the number of documents matching a query.\n\nThe query can be provided either by using a simple query string as a parameter, or by defining Query DSL within the request body.\nThe query is optional. When no query is provided, the API uses `match_all` to count all the documents.\n\nThe count API supports multi-target syntax. You can run a single count API search across multiple data streams and indices.\n\nThe operation is broadcast across all shards.\nFor each shard ID group, a replica is chosen and the search is run against it.\nThis means that replicas increase the scalability of the count.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'count',
      responses: { '200': Count200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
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
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        preference: z.string().exactOptional(),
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
        stats: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.string(),
          ])
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
