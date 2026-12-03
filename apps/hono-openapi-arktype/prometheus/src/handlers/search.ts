import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type('string').describe('NDJSON response stream.')),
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
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search_expr?': 'string',
        'fuzz_threshold?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fuzz_alg?': "'subsequence' | 'jarowinkler'",
        'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': "'alpha' | 'score'",
        'sort_dir?': "'asc' | 'dsc'",
        'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string',
        'include_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'batch_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
              schema: resolver(type('string').describe('NDJSON response stream.')),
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
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Form field: Series selector argument used to scope metric discovery.'),
        'search[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Form field: One or more search terms matched against metric names (OR logic).',
          ),
        'search_expr?': type('string').describe(
          'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        ),
        'fuzz_threshold?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          ),
        'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        ),
        'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Form field: Whether matching is case-sensitive.'),
        'sort_by?': type("'alpha' | 'score'").describe(
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        ),
        'sort_dir?': type("'asc' | 'dsc'").describe(
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        ),
        'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Form field: Include the relevance score in each result record.'),
        'start?': type('string').describe('Form field: The start time of the query.'),
        'end?': type('string').describe('Form field: The end time of the query.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Form field: The maximum number of results to return.'),
        'batch_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          ),
        'cursor?': type('string').describe(
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        ),
        'include_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Form field: Include metric metadata in each result.'),
        '+': 'reject',
      }).describe('POST request body for metric name search.'),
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
              schema: resolver(type('string').describe('NDJSON response stream.')),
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
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search_expr?': 'string',
        'fuzz_threshold?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fuzz_alg?': "'subsequence' | 'jarowinkler'",
        'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': "'alpha' | 'score'",
        'sort_dir?': "'asc' | 'dsc'",
        'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string',
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'batch_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
              schema: resolver(type('string').describe('NDJSON response stream.')),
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
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Form field: Series selector argument used to scope label discovery.'),
        'search[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Form field: One or more search terms matched against label names (OR logic).'),
        'search_expr?': type('string').describe(
          'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        ),
        'fuzz_threshold?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          ),
        'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        ),
        'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Form field: Whether matching is case-sensitive.'),
        'sort_by?': type("'alpha' | 'score'").describe(
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        ),
        'sort_dir?': type("'asc' | 'dsc'").describe(
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        ),
        'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Form field: Include the relevance score in each result record.'),
        'start?': type('string').describe('Form field: The start time of the query.'),
        'end?': type('string').describe('Form field: The end time of the query.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Form field: The maximum number of results to return.'),
        'batch_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          ),
        'cursor?': type('string').describe(
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        ),
        '+': 'reject',
      }).describe('POST request body for label name search.'),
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
              schema: resolver(type('string').describe('NDJSON response stream.')),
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
      type({
        'label?': 'string',
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search_expr?': 'string',
        'fuzz_threshold?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fuzz_alg?': "'subsequence' | 'jarowinkler'",
        'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': "'alpha' | 'score'",
        'sort_dir?': "'asc' | 'dsc'",
        'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string',
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'batch_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
              schema: resolver(type('string').describe('NDJSON response stream.')),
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
      type({
        'label?': type('string').describe(
          'Form field: Label name whose values should be searched. Required unless cursor is set.',
        ),
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Form field: Series selector argument used to scope label value discovery.'),
        'search[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Form field: One or more search terms matched against label values (OR logic).',
          ),
        'search_expr?': type('string').describe(
          'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        ),
        'fuzz_threshold?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          ),
        'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        ),
        'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Form field: Whether matching is case-sensitive.'),
        'sort_by?': type("'alpha' | 'score'").describe(
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        ),
        'sort_dir?': type("'asc' | 'dsc'").describe(
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        ),
        'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Form field: Include the relevance score in each result record.'),
        'start?': type('string').describe('Form field: The start time of the query.'),
        'end?': type('string').describe('Form field: The end time of the query.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Form field: The maximum number of results to return.'),
        'batch_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          ),
        'cursor?': type('string').describe(
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        ),
        '+': 'reject',
      }).describe('POST request body for label value search.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
