import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationSchema,
  TypesHttpHeadersSchema,
  TypesIndexNameSchema,
  TypesTaskFailureSchema,
  RollupTypesFieldMetricSchema,
  RollupTypesGroupingsSchema,
  RollupGetJobsRollupJobSchema,
  RollupGetRollupCapsRollupCapabilitiesSchema,
  RollupGetRollupIndexCapsIndexCapabilitiesSchema,
} from '../../components/schemas'

export const RollupModel = {
  rollupGetJobsParams: t.Object({ id: t.String() }),
  rollupGetJobsResponse200: t.Object({ jobs: t.Array(RollupGetJobsRollupJobSchema) }),
  rollupPutJobParams: t.Object({ id: t.String() }),
  rollupPutJobBody: t.Object({
    cron: t.String({
      description:
        'A cron string which defines the intervals when the rollup job should be executed. When the interval\ntriggers, the indexer attempts to rollup the data in the index pattern. The cron pattern is unrelated\nto the time interval of the data being rolled up. For example, you may wish to create hourly rollups\nof your document but to only run the indexer on a daily basis at midnight, as defined by the cron. The\ncron pattern is defined just like a Watcher cron schedule.',
    }),
    groups: RollupTypesGroupingsSchema,
    index_pattern: t.String({
      description:
        'The index or index pattern to roll up. Supports wildcard-style patterns (`logstash-*`). The job attempts to\nrollup the entire index or index-pattern.',
    }),
    metrics: t.Optional(
      t.Array(RollupTypesFieldMetricSchema, {
        description:
          'Defines the metrics to collect for each grouping tuple. By default, only the doc_counts are collected for each\ngroup. To make rollup useful, you will often add metrics like averages, mins, maxes, etc. Metrics are defined\non a per-field basis and for each field you configure which metric should be collected.',
      }),
    ),
    page_size: t.Number({
      description:
        'The number of bucket results that are processed on each iteration of the rollup indexer. A larger value tends\nto execute faster, but requires more memory during processing. This value has no effect on how the data is\nrolled up; it is merely used for tweaking the speed or memory cost of the indexer.',
    }),
    rollup_index: TypesIndexNameSchema,
    timeout: t.Optional(TypesDurationSchema),
    headers: t.Optional(TypesHttpHeadersSchema),
  }),
  rollupDeleteJobParams: t.Object({ id: t.String() }),
  rollupDeleteJobResponse200: t.Object({
    acknowledged: t.Boolean(),
    task_failures: t.Optional(t.Array(TypesTaskFailureSchema)),
  }),
  rollupGetJobs1Response200: t.Object({ jobs: t.Array(RollupGetJobsRollupJobSchema) }),
  rollupGetRollupCapsParams: t.Object({ id: t.String() }),
  rollupGetRollupCapsResponse200: t.Record(t.String(), RollupGetRollupCapsRollupCapabilitiesSchema),
  rollupGetRollupCaps1Response200: t.Record(
    t.String(),
    RollupGetRollupCapsRollupCapabilitiesSchema,
  ),
  rollupGetRollupIndexCapsParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  rollupGetRollupIndexCapsResponse200: t.Record(
    t.String(),
    RollupGetRollupIndexCapsIndexCapabilitiesSchema,
  ),
  rollupStartJobParams: t.Object({ id: t.String() }),
  rollupStartJobResponse200: t.Object({ started: t.Boolean() }),
  rollupStopJobParams: t.Object({ id: t.String() }),
  rollupStopJobQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  rollupStopJobResponse200: t.Object({ stopped: t.Boolean() }),
} as const

export type RollupModel = { [k in keyof typeof RollupModel]: UnwrapSchema<(typeof RollupModel)[k]> }
