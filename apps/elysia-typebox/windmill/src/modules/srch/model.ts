import { t, type UnwrapSchema } from 'elysia'
import { JobSearchHitSchema, LogSearchHitSchema } from '../../components/schemas'

export const SrchModel = {
  searchJobsIndexParams: t.Object({ workspace: t.String() }),
  searchJobsIndexQuery: t.Object({
    search_query: t.String(),
    pagination_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  searchJobsIndexResponse200: t.Object({
    query_parse_errors: t.Optional(
      t.Array(t.String(), {
        description: "a list of the terms that couldn't be parsed (and thus ignored)",
      }),
    ),
    hits: t.Optional(
      t.Array(JobSearchHitSchema, { description: 'the jobs that matched the query' }),
    ),
    hit_count: t.Optional(t.Number({ description: 'how many jobs matched in total' })),
    index_metadata: t.Optional(
      t.Object(
        {
          indexed_until: t.Optional(
            t.Date({ description: 'Datetime of the most recently indexed job' }),
          ),
          lost_lock_ownership: t.Optional(
            t.Boolean({ description: 'Is the current indexer service being replaced' }),
          ),
          max_index_time_window_secs: t.Optional(
            t.Number({ description: 'Maximum time window in seconds for indexing' }),
          ),
        },
        { description: 'Metadata about the index current state' },
      ),
    ),
  }),
  searchLogsIndexQuery: t.Object({
    search_query: t.String(),
    mode: t.String(),
    worker_group: t.Optional(t.String()),
    hostname: t.String(),
    min_ts: t.Optional(t.Date()),
    max_ts: t.Optional(t.Date()),
  }),
  searchLogsIndexResponse200: t.Object({
    query_parse_errors: t.Optional(
      t.Array(t.String(), {
        description: "a list of the terms that couldn't be parsed (and thus ignored)",
      }),
    ),
    hits: t.Optional(
      t.Array(LogSearchHitSchema, {
        description: 'the log lines that matched the query, newest first',
      }),
    ),
  }),
  countSearchLogsIndexQuery: t.Object({
    search_query: t.String(),
    min_ts: t.Optional(t.Date()),
    max_ts: t.Optional(t.Date()),
  }),
  countSearchLogsIndexResponse200: t.Object({
    query_parse_errors: t.Optional(
      t.Array(t.String(), {
        description: "a list of the terms that couldn't be parsed (and thus ignored)",
      }),
    ),
    count_per_host: t.Optional(
      t.Object({}, { description: 'count of log lines that matched the query per hostname' }),
    ),
  }),
  getIndexDiskStorageSizesResponse200: t.Object({
    job_index_disk_size_bytes: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    ),
    log_index_disk_size_bytes: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    ),
  }),
} as const

export type SrchModel = { [k in keyof typeof SrchModel]: UnwrapSchema<(typeof SrchModel)[k]> }
