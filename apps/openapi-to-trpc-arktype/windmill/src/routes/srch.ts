import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JobSearchHitSchema, LogSearchHitSchema } from '../components'

const t = initTRPC.create()

export const srchRouter = t.router({
  getSrchWWorkspaceIndexSearchJob: t.procedure
    .input(
      type({ workspace: 'string', search_query: 'string', 'pagination_offset?': 'number.integer' }),
    )
    .output(
      type({
        'query_parse_errors?': type('string[]').describe(
          "a list of the terms that couldn't be parsed (and thus ignored)",
        ),
        'hits?': type(JobSearchHitSchema).array().describe('the jobs that matched the query'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexSearchServiceLogs: t.procedure
    .input(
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
    )
    .output(
      type({
        'query_parse_errors?': type('string[]').describe(
          "a list of the terms that couldn't be parsed (and thus ignored)",
        ),
        'hits?': type(LogSearchHitSchema)
          .array()
          .describe('the log lines that matched the query, newest first'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexSearchCountServiceLogs: t.procedure
    .input(
      type({
        search_query: 'string',
        'min_ts?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_ts?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'query_parse_errors?': type('string[]').describe(
          "a list of the terms that couldn't be parsed (and thus ignored)",
        ),
        'count_per_host?': type({}).describe(
          'count of log lines that matched the query per hostname',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexStorageDisk: t.procedure
    .output(
      type({
        'job_index_disk_size_bytes?': 'number.integer | null',
        'log_index_disk_size_bytes?': 'number.integer | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
