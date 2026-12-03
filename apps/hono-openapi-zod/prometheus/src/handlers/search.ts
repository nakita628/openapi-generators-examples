import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/metric_names',
    describeRoute({
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names',
      responses: {
        '200': {
          description: 'Metric names streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(z.string().meta({ description: 'NDJSON response stream.' })),
              examples: {
                metricNamesStream: {
                  summary: 'NDJSON stream of metric names',
                  value:
                    '{"results":[{"name":"http_requests_total","type":"counter","help":"Total HTTP requests."}]}\n{"status":"success","has_more":false,"returned":1}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching metric names.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'search[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.stringbool().exactOptional(),
        cursor: z.string().exactOptional(),
        include_metadata: z.stringbool().exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
        batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/metric_names',
    describeRoute({
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names-post',
      responses: {
        '200': {
          description: 'Metric names streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(z.string().meta({ description: 'NDJSON response stream.' })),
              examples: {
                metricNamesStream: {
                  summary: 'NDJSON stream of metric names',
                  value:
                    '{"results":[{"name":"http_requests_total","type":"counter","help":"Total HTTP requests."}]}\n{"status":"success","has_more":false,"returned":1}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching metric names via POST.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      z
        .strictObject({
          'match[]': z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description: 'Form field: Series selector argument used to scope metric discovery.',
              examples: [['{job="prometheus"}']],
            })
            .exactOptional(),
          'search[]': z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Form field: One or more search terms matched against metric names (OR logic).',
              examples: [['http_req']],
            })
            .exactOptional(),
          search_expr: z
            .string()
            .meta({
              description:
                'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              examples: ['http AND NOT bucket'],
            })
            .exactOptional(),
          fuzz_threshold: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
              examples: [80],
            })
            .exactOptional(),
          fuzz_alg: z
            .enum(['subsequence', 'jarowinkler'])
            .meta({
              description:
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              examples: ['subsequence'],
            })
            .exactOptional(),
          case_sensitive: z
            .stringbool()
            .meta({ description: 'Form field: Whether matching is case-sensitive.' })
            .exactOptional(),
          sort_by: z
            .enum(['alpha', 'score'])
            .meta({
              description:
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              examples: ['alpha'],
            })
            .exactOptional(),
          sort_dir: z
            .enum(['asc', 'dsc'])
            .meta({
              description:
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              examples: ['asc'],
            })
            .exactOptional(),
          include_score: z
            .stringbool()
            .meta({ description: 'Form field: Include the relevance score in each result record.' })
            .exactOptional(),
          start: z
            .string()
            .meta({
              description: 'Form field: The start time of the query.',
              examples: ['2026-01-02T12:37:00.000Z'],
            })
            .exactOptional(),
          end: z
            .string()
            .meta({
              description: 'Form field: The end time of the query.',
              examples: ['2026-01-02T13:37:00.000Z'],
            })
            .exactOptional(),
          limit: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .default(100n)
            .meta({
              description: 'Form field: The maximum number of results to return.',
              examples: [20],
            })
            .exactOptional(),
          batch_size: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .default(100n)
            .meta({
              description:
                'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
              examples: [20],
            })
            .exactOptional(),
          cursor: z
            .string()
            .meta({
              description:
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
            })
            .exactOptional(),
          include_metadata: z
            .stringbool()
            .meta({ description: 'Form field: Include metric metadata in each result.' })
            .exactOptional(),
        })
        .meta({ description: 'POST request body for metric name search.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_names',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label names',
      operationId: 'search-label-names',
      responses: {
        '200': {
          description: 'Label names streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(z.string().meta({ description: 'NDJSON response stream.' })),
              examples: {
                labelNamesStream: {
                  summary: 'NDJSON stream of label names',
                  value:
                    '{"results":[{"name":"instance"},{"name":"job"}]}\n{"status":"success","has_more":false,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label names.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'search[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.stringbool().exactOptional(),
        cursor: z.string().exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
        batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/label_names',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label names',
      operationId: 'search-label-names-post',
      responses: {
        '200': {
          description: 'Label names streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(z.string().meta({ description: 'NDJSON response stream.' })),
              examples: {
                labelNamesStream: {
                  summary: 'NDJSON stream of label names',
                  value:
                    '{"results":[{"name":"instance"},{"name":"job"}]}\n{"status":"success","has_more":false,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label names via POST.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      z
        .strictObject({
          'match[]': z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description: 'Form field: Series selector argument used to scope label discovery.',
              examples: [['{__name__="up"}']],
            })
            .exactOptional(),
          'search[]': z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Form field: One or more search terms matched against label names (OR logic).',
              examples: [['inst']],
            })
            .exactOptional(),
          search_expr: z
            .string()
            .meta({
              description:
                'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              examples: ['inst OR job'],
            })
            .exactOptional(),
          fuzz_threshold: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
              examples: [80],
            })
            .exactOptional(),
          fuzz_alg: z
            .enum(['subsequence', 'jarowinkler'])
            .meta({
              description:
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              examples: ['subsequence'],
            })
            .exactOptional(),
          case_sensitive: z
            .stringbool()
            .meta({ description: 'Form field: Whether matching is case-sensitive.' })
            .exactOptional(),
          sort_by: z
            .enum(['alpha', 'score'])
            .meta({
              description:
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              examples: ['alpha'],
            })
            .exactOptional(),
          sort_dir: z
            .enum(['asc', 'dsc'])
            .meta({
              description:
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              examples: ['asc'],
            })
            .exactOptional(),
          include_score: z
            .stringbool()
            .meta({ description: 'Form field: Include the relevance score in each result record.' })
            .exactOptional(),
          start: z
            .string()
            .meta({
              description: 'Form field: The start time of the query.',
              examples: ['2026-01-02T12:37:00.000Z'],
            })
            .exactOptional(),
          end: z
            .string()
            .meta({
              description: 'Form field: The end time of the query.',
              examples: ['2026-01-02T13:37:00.000Z'],
            })
            .exactOptional(),
          limit: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .default(100n)
            .meta({
              description: 'Form field: The maximum number of results to return.',
              examples: [20],
            })
            .exactOptional(),
          batch_size: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .default(100n)
            .meta({
              description:
                'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
              examples: [20],
            })
            .exactOptional(),
          cursor: z
            .string()
            .meta({
              description:
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
            })
            .exactOptional(),
        })
        .meta({ description: 'POST request body for label name search.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_values',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values',
      responses: {
        '200': {
          description: 'Label values streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(z.string().meta({ description: 'NDJSON response stream.' })),
              examples: {
                labelValuesStream: {
                  summary: 'NDJSON stream of label values',
                  value:
                    '{"results":[{"value":"localhost:9090"},{"value":"localhost:9091"}]}\n{"status":"success","has_more":true,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label values.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        label: z.string().exactOptional(),
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'search[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.stringbool().exactOptional(),
        cursor: z.string().exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
        batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/label_values',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values-post',
      responses: {
        '200': {
          description: 'Label values streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(z.string().meta({ description: 'NDJSON response stream.' })),
              examples: {
                labelValuesStream: {
                  summary: 'NDJSON stream of label values',
                  value:
                    '{"results":[{"value":"localhost:9090"},{"value":"localhost:9091"}]}\n{"status":"success","has_more":true,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label values via POST.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      z
        .strictObject({
          label: z
            .string()
            .meta({
              description:
                'Form field: Label name whose values should be searched. Required unless cursor is set.',
              examples: ['instance'],
            })
            .exactOptional(),
          'match[]': z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Form field: Series selector argument used to scope label value discovery.',
              examples: [['up']],
            })
            .exactOptional(),
          'search[]': z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Form field: One or more search terms matched against label values (OR logic).',
              examples: [['909']],
            })
            .exactOptional(),
          search_expr: z
            .string()
            .meta({
              description:
                'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              examples: ['909 AND NOT 9091'],
            })
            .exactOptional(),
          fuzz_threshold: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
              examples: [80],
            })
            .exactOptional(),
          fuzz_alg: z
            .enum(['subsequence', 'jarowinkler'])
            .meta({
              description:
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              examples: ['subsequence'],
            })
            .exactOptional(),
          case_sensitive: z
            .stringbool()
            .meta({ description: 'Form field: Whether matching is case-sensitive.' })
            .exactOptional(),
          sort_by: z
            .enum(['alpha', 'score'])
            .meta({
              description:
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              examples: ['alpha'],
            })
            .exactOptional(),
          sort_dir: z
            .enum(['asc', 'dsc'])
            .meta({
              description:
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              examples: ['asc'],
            })
            .exactOptional(),
          include_score: z
            .stringbool()
            .meta({ description: 'Form field: Include the relevance score in each result record.' })
            .exactOptional(),
          start: z
            .string()
            .meta({
              description: 'Form field: The start time of the query.',
              examples: ['2026-01-02T12:37:00.000Z'],
            })
            .exactOptional(),
          end: z
            .string()
            .meta({
              description: 'Form field: The end time of the query.',
              examples: ['2026-01-02T13:37:00.000Z'],
            })
            .exactOptional(),
          limit: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .default(100n)
            .meta({
              description: 'Form field: The maximum number of results to return.',
              examples: [20],
            })
            .exactOptional(),
          batch_size: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .default(100n)
            .meta({
              description:
                'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
              examples: [20],
            })
            .exactOptional(),
          cursor: z
            .string()
            .meta({
              description:
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
            })
            .exactOptional(),
        })
        .meta({ description: 'POST request body for label value search.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
