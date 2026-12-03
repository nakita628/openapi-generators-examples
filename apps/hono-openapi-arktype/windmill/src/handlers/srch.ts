import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { JobSearchHitSchema, LogSearchHitSchema } from '../components'

export const srchHandler = new Hono()
  .get(
    '/srch/w/:workspace/index/search/job',
    describeRoute({
      summary: 'Search through jobs with a string query',
      operationId: 'searchJobsIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'search results',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'query_parse_errors?': type('string[]').describe(
                    "a list of the terms that couldn't be parsed (and thus ignored)",
                  ),
                  'hits?': type(JobSearchHitSchema)
                    .array()
                    .describe('the jobs that matched the query'),
                  'hit_count?': type('number').describe('how many jobs matched in total'),
                  'index_metadata?': type({
                    'indexed_until?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Datetime of the most recently indexed job'),
                    'lost_lock_ownership?': type('boolean').describe(
                      'Is the current indexer service being replaced',
                    ),
                    'max_index_time_window_secs?': type('number').describe(
                      'Maximum time window in seconds for indexing',
                    ),
                  }).describe('Metadata about the index current state'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        search_query: 'string',
        'pagination_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/search/service_logs',
    describeRoute({
      summary: 'Search through service logs with a string query',
      operationId: 'searchLogsIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'search results',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'query_parse_errors?': type('string[]').describe(
                    "a list of the terms that couldn't be parsed (and thus ignored)",
                  ),
                  'hits?': type(LogSearchHitSchema)
                    .array()
                    .describe('the log lines that matched the query, newest first'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        search_query: 'string',
        mode: 'string',
        'worker_group?': 'string',
        hostname: 'string',
        'min_ts?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_ts?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/search/count_service_logs',
    describeRoute({
      summary: 'Search and count the log line hits on every provided host',
      operationId: 'countSearchLogsIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'search results',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'query_parse_errors?': type('string[]').describe(
                    "a list of the terms that couldn't be parsed (and thus ignored)",
                  ),
                  'count_per_host?': type({}).describe(
                    'count of log lines that matched the query per hostname',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        search_query: 'string',
        'min_ts?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_ts?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/storage/disk',
    describeRoute({
      summary: 'Get index disk storage sizes from the indexer.',
      operationId: 'getIndexDiskStorageSizes',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'disk storage sizes for each index',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'job_index_disk_size_bytes?': 'number.integer | null',
                  'log_index_disk_size_bytes?': 'number.integer | null',
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
