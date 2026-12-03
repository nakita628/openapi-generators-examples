import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesQueryDslQueryContainerSchema,
  TypesQueryDslOperatorSchema,
  TypesExpandWildcardSchema,
  IndicesValidateQuery200Response,
} from '../components'

export const validateHandler = new Hono()
  .get(
    '/_validate/query',
    describeRoute({
      tags: ['indices'],
      summary: 'Validate a query',
      description:
        'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
      operationId: 'indices-validate-query',
      responses: { '200': IndicesValidateQuery200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        all_shards: z.stringbool().default(false).exactOptional(),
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
        explain: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        rewrite: z.stringbool().default(false).exactOptional(),
        q: z.string().exactOptional(),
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
      }),
    ),
    validator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_validate/query',
    describeRoute({
      tags: ['indices'],
      summary: 'Validate a query',
      description:
        'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
      operationId: 'indices-validate-query-1',
      responses: { '200': IndicesValidateQuery200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        all_shards: z.stringbool().default(false).exactOptional(),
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
        explain: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        rewrite: z.stringbool().default(false).exactOptional(),
        q: z.string().exactOptional(),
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
      }),
    ),
    validator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
