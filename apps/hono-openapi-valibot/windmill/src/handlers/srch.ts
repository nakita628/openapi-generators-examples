import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    query_parse_errors: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "a list of the terms that couldn't be parsed (and thus ignored)",
                      ),
                    ),
                    hits: v.pipe(
                      v.array(JobSearchHitSchema),
                      v.description('the jobs that matched the query'),
                    ),
                    hit_count: v.pipe(v.number(), v.description('how many jobs matched in total')),
                    index_metadata: v.pipe(
                      v.partial(
                        v.object({
                          indexed_until: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('Datetime of the most recently indexed job'),
                          ),
                          lost_lock_ownership: v.pipe(
                            v.boolean(),
                            v.description('Is the current indexer service being replaced'),
                          ),
                          max_index_time_window_secs: v.pipe(
                            v.number(),
                            v.description('Maximum time window in seconds for indexing'),
                          ),
                        }),
                      ),
                      v.description('Metadata about the index current state'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ workspace: v.string() })),
    validator(
      'query',
      v.object({
        search_query: v.string(),
        pagination_offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
                v.partial(
                  v.object({
                    query_parse_errors: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "a list of the terms that couldn't be parsed (and thus ignored)",
                      ),
                    ),
                    hits: v.pipe(
                      v.array(LogSearchHitSchema),
                      v.description('the log lines that matched the query, newest first'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        search_query: v.string(),
        mode: v.string(),
        worker_group: v.optional(v.string()),
        hostname: v.string(),
        min_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
                v.partial(
                  v.object({
                    query_parse_errors: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "a list of the terms that couldn't be parsed (and thus ignored)",
                      ),
                    ),
                    count_per_host: v.pipe(
                      v.object({}),
                      v.description('count of log lines that matched the query per hostname'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        search_query: v.string(),
        min_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
                v.partial(
                  v.object({
                    job_index_disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                    log_index_disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
