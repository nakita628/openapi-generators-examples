import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.pipe(v.string(), v.description('NDJSON response stream.'))),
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
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'search[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search_expr: v.optional(v.string()),
        fuzz_threshold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fuzz_alg: v.optional(
          v.pipe(
            v.picklist(['subsequence', 'jarowinkler']),
            v.metadata({ examples: ['subsequence'] }),
          ),
        ),
        case_sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_by: v.optional(
          v.pipe(v.picklist(['alpha', 'score']), v.metadata({ examples: ['alpha'] })),
        ),
        sort_dir: v.optional(v.pipe(v.picklist(['asc', 'dsc']), v.metadata({ examples: ['asc'] }))),
        include_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cursor: v.optional(v.string()),
        include_metadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          '100',
        ),
        batch_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          '100',
        ),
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
              schema: resolver(v.pipe(v.string(), v.description('NDJSON response stream.'))),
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
      v.pipe(
        v.strictObject({
          'match[]': v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Form field: Series selector argument used to scope metric discovery.'),
              v.metadata({ examples: [['{job="prometheus"}']] }),
            ),
          ),
          'search[]': v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                'Form field: One or more search terms matched against metric names (OR logic).',
              ),
              v.metadata({ examples: [['http_req']] }),
            ),
          ),
          search_expr: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              ),
              v.metadata({ examples: ['http AND NOT bucket'] }),
            ),
          ),
          fuzz_threshold: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
              ),
              v.metadata({ examples: [80] }),
            ),
          ),
          fuzz_alg: v.optional(
            v.pipe(
              v.picklist(['subsequence', 'jarowinkler']),
              v.description(
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              ),
              v.metadata({ examples: ['subsequence'] }),
            ),
          ),
          case_sensitive: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Form field: Whether matching is case-sensitive.'),
            ),
          ),
          sort_by: v.optional(
            v.pipe(
              v.picklist(['alpha', 'score']),
              v.description(
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              ),
              v.metadata({ examples: ['alpha'] }),
            ),
          ),
          sort_dir: v.optional(
            v.pipe(
              v.picklist(['asc', 'dsc']),
              v.description(
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              ),
              v.metadata({ examples: ['asc'] }),
            ),
          ),
          include_score: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Form field: Include the relevance score in each result record.'),
            ),
          ),
          start: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The start time of the query.'),
              v.metadata({ examples: ['2026-01-02T12:37:00.000Z'] }),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The end time of the query.'),
              v.metadata({ examples: ['2026-01-02T13:37:00.000Z'] }),
            ),
          ),
          limit: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              '100',
            ),
            v.description('Form field: The maximum number of results to return.'),
            v.metadata({ examples: [20] }),
          ),
          batch_size: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              '100',
            ),
            v.description(
              'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
            ),
            v.metadata({ examples: [20] }),
          ),
          cursor: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
              ),
            ),
          ),
          include_metadata: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Form field: Include metric metadata in each result.'),
            ),
          ),
        }),
        v.description('POST request body for metric name search.'),
      ),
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
              schema: resolver(v.pipe(v.string(), v.description('NDJSON response stream.'))),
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
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'search[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search_expr: v.optional(v.string()),
        fuzz_threshold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fuzz_alg: v.optional(
          v.pipe(
            v.picklist(['subsequence', 'jarowinkler']),
            v.metadata({ examples: ['subsequence'] }),
          ),
        ),
        case_sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_by: v.optional(
          v.pipe(v.picklist(['alpha', 'score']), v.metadata({ examples: ['alpha'] })),
        ),
        sort_dir: v.optional(v.pipe(v.picklist(['asc', 'dsc']), v.metadata({ examples: ['asc'] }))),
        include_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          '100',
        ),
        batch_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          '100',
        ),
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
              schema: resolver(v.pipe(v.string(), v.description('NDJSON response stream.'))),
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
      v.pipe(
        v.strictObject({
          'match[]': v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Form field: Series selector argument used to scope label discovery.'),
              v.metadata({ examples: [['{__name__="up"}']] }),
            ),
          ),
          'search[]': v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                'Form field: One or more search terms matched against label names (OR logic).',
              ),
              v.metadata({ examples: [['inst']] }),
            ),
          ),
          search_expr: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              ),
              v.metadata({ examples: ['inst OR job'] }),
            ),
          ),
          fuzz_threshold: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
              ),
              v.metadata({ examples: [80] }),
            ),
          ),
          fuzz_alg: v.optional(
            v.pipe(
              v.picklist(['subsequence', 'jarowinkler']),
              v.description(
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              ),
              v.metadata({ examples: ['subsequence'] }),
            ),
          ),
          case_sensitive: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Form field: Whether matching is case-sensitive.'),
            ),
          ),
          sort_by: v.optional(
            v.pipe(
              v.picklist(['alpha', 'score']),
              v.description(
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              ),
              v.metadata({ examples: ['alpha'] }),
            ),
          ),
          sort_dir: v.optional(
            v.pipe(
              v.picklist(['asc', 'dsc']),
              v.description(
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              ),
              v.metadata({ examples: ['asc'] }),
            ),
          ),
          include_score: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Form field: Include the relevance score in each result record.'),
            ),
          ),
          start: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The start time of the query.'),
              v.metadata({ examples: ['2026-01-02T12:37:00.000Z'] }),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The end time of the query.'),
              v.metadata({ examples: ['2026-01-02T13:37:00.000Z'] }),
            ),
          ),
          limit: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              '100',
            ),
            v.description('Form field: The maximum number of results to return.'),
            v.metadata({ examples: [20] }),
          ),
          batch_size: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              '100',
            ),
            v.description(
              'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
            ),
            v.metadata({ examples: [20] }),
          ),
          cursor: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
              ),
            ),
          ),
        }),
        v.description('POST request body for label name search.'),
      ),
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
              schema: resolver(v.pipe(v.string(), v.description('NDJSON response stream.'))),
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
      v.object({
        label: v.optional(v.string()),
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'search[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search_expr: v.optional(v.string()),
        fuzz_threshold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fuzz_alg: v.optional(
          v.pipe(
            v.picklist(['subsequence', 'jarowinkler']),
            v.metadata({ examples: ['subsequence'] }),
          ),
        ),
        case_sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_by: v.optional(
          v.pipe(v.picklist(['alpha', 'score']), v.metadata({ examples: ['alpha'] })),
        ),
        sort_dir: v.optional(v.pipe(v.picklist(['asc', 'dsc']), v.metadata({ examples: ['asc'] }))),
        include_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          '100',
        ),
        batch_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          '100',
        ),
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
              schema: resolver(v.pipe(v.string(), v.description('NDJSON response stream.'))),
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
      v.pipe(
        v.strictObject({
          label: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: Label name whose values should be searched. Required unless cursor is set.',
              ),
              v.metadata({ examples: ['instance'] }),
            ),
          ),
          'match[]': v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                'Form field: Series selector argument used to scope label value discovery.',
              ),
              v.metadata({ examples: [['up']] }),
            ),
          ),
          'search[]': v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                'Form field: One or more search terms matched against label values (OR logic).',
              ),
              v.metadata({ examples: [['909']] }),
            ),
          ),
          search_expr: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              ),
              v.metadata({ examples: ['909 AND NOT 9091'] }),
            ),
          ),
          fuzz_threshold: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
              ),
              v.metadata({ examples: [80] }),
            ),
          ),
          fuzz_alg: v.optional(
            v.pipe(
              v.picklist(['subsequence', 'jarowinkler']),
              v.description(
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              ),
              v.metadata({ examples: ['subsequence'] }),
            ),
          ),
          case_sensitive: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Form field: Whether matching is case-sensitive.'),
            ),
          ),
          sort_by: v.optional(
            v.pipe(
              v.picklist(['alpha', 'score']),
              v.description(
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              ),
              v.metadata({ examples: ['alpha'] }),
            ),
          ),
          sort_dir: v.optional(
            v.pipe(
              v.picklist(['asc', 'dsc']),
              v.description(
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              ),
              v.metadata({ examples: ['asc'] }),
            ),
          ),
          include_score: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Form field: Include the relevance score in each result record.'),
            ),
          ),
          start: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The start time of the query.'),
              v.metadata({ examples: ['2026-01-02T12:37:00.000Z'] }),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: The end time of the query.'),
              v.metadata({ examples: ['2026-01-02T13:37:00.000Z'] }),
            ),
          ),
          limit: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              '100',
            ),
            v.description('Form field: The maximum number of results to return.'),
            v.metadata({ examples: [20] }),
          ),
          batch_size: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              '100',
            ),
            v.description(
              'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
            ),
            v.metadata({ examples: [20] }),
          ),
          cursor: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
              ),
            ),
          ),
        }),
        v.description('POST request body for label value search.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
