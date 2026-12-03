import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIndexNameSchema,
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
  Msearch200Response,
  MsearchTemplate200Response,
} from '../components'

export const msearchHandler = new Hono()
  .get(
    '/_msearch',
    describeRoute({
      tags: ['search'],
      summary: 'Run multiple searches',
      description:
        'The format of the request is similar to the bulk API format and makes use of the newline delimited JSON (NDJSON) format.\nThe structure is as follows:\n\n```\nheader\\n\nbody\\n\nheader\\n\nbody\\n\n```\n\nThis structure is specifically optimized to reduce parsing if a specific search ends up redirected to another node.\n\nIMPORTANT: The final line of data must end with a newline character `\\n`.\nEach newline character may be preceded by a carriage return `\\r`.\nWhen sending requests to this endpoint the `Content-Type` header should be set to `application/x-ndjson`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'msearch',
      responses: { '200': Msearch200Response },
    }),
    validator(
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
    validator('json', z.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_msearch',
    describeRoute({
      tags: ['search'],
      summary: 'Run multiple searches',
      description:
        'The format of the request is similar to the bulk API format and makes use of the newline delimited JSON (NDJSON) format.\nThe structure is as follows:\n\n```\nheader\\n\nbody\\n\nheader\\n\nbody\\n\n```\n\nThis structure is specifically optimized to reduce parsing if a specific search ends up redirected to another node.\n\nIMPORTANT: The final line of data must end with a newline character `\\n`.\nEach newline character may be preceded by a carriage return `\\r`.\nWhen sending requests to this endpoint the `Content-Type` header should be set to `application/x-ndjson`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'msearch-1',
      responses: { '200': Msearch200Response },
    }),
    validator(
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
    validator('json', z.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_msearch/template',
    describeRoute({
      tags: ['search'],
      summary: 'Run multiple templated searches',
      description:
        'Run multiple templated searches with a single request.\nIf you are providing a text file or text input to `curl`, use the `--data-binary` flag instead of `-d` to preserve newlines.\nFor example:\n\n```\n$ cat requests\n{ "index": "my-index" }\n{ "id": "my-search-template", "params": { "query_string": "hello world", "from": 0, "size": 10 }}\n{ "index": "my-other-index" }\n{ "id": "my-other-search-template", "params": { "query_type": "match_all" }}\n\n$ curl -H "Content-Type: application/x-ndjson" -XGET localhost:9200/_msearch/template --data-binary "@requests"; echo\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about searching templates',
        url: 'https://www.elastic.co/docs/solutions/search/search-templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/multi-search-template.html',
      },
      operationId: 'msearch-template',
      responses: { '200': MsearchTemplate200Response },
    }),
    validator(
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
    validator('json', z.array(GlobalMsearchTemplateRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_msearch/template',
    describeRoute({
      tags: ['search'],
      summary: 'Run multiple templated searches',
      description:
        'Run multiple templated searches with a single request.\nIf you are providing a text file or text input to `curl`, use the `--data-binary` flag instead of `-d` to preserve newlines.\nFor example:\n\n```\n$ cat requests\n{ "index": "my-index" }\n{ "id": "my-search-template", "params": { "query_string": "hello world", "from": 0, "size": 10 }}\n{ "index": "my-other-index" }\n{ "id": "my-other-search-template", "params": { "query_type": "match_all" }}\n\n$ curl -H "Content-Type: application/x-ndjson" -XGET localhost:9200/_msearch/template --data-binary "@requests"; echo\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about searching templates',
        url: 'https://www.elastic.co/docs/solutions/search/search-templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/multi-search-template.html',
      },
      operationId: 'msearch-template-1',
      responses: { '200': MsearchTemplate200Response },
    }),
    validator(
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
    validator('json', z.array(GlobalMsearchTemplateRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
