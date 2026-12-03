import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesTaskFailureSchema,
  TypesHttpHeadersSchema,
  RollupTypesGroupingsSchema,
  RollupTypesFieldMetricSchema,
  RollupGetJobs200Response,
  RollupGetRollupCaps200Response,
} from '../components'

export const rollupHandler = new Hono()
  .get(
    '/_rollup/job/:id',
    describeRoute({
      tags: ['rollup'],
      summary: 'Get rollup job information',
      description:
        'Get the configuration, stats, and status of rollup jobs.\n\nNOTE: This API returns only active (both `STARTED` and `STOPPED`) jobs.\nIf a job was created, ran for a while, then was deleted, the API does not return any details about it.\nFor details about a historical rollup job, the rollup capabilities API may be more useful.\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-jobs',
      responses: { '200': RollupGetJobs200Response },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_rollup/job/:id',
    describeRoute({
      tags: ['rollup'],
      summary: 'Create a rollup job',
      description:
        'WARNING: From 8.15.0, calling this API in a cluster with no rollup usage will fail with a message about the deprecation and planned removal of rollup features. A cluster needs to contain either a rollup job or a rollup index in order for this API to be allowed to run.\n\nThe rollup job configuration contains all the details about how the job should run, when it indexes documents, and what future queries will be able to run against the rollup index.\n\nThere are three main sections to the job configuration: the logistical details about the job (for example, the cron schedule), the fields that are used for grouping, and what metrics to collect for each group.\n\nJobs are created in a `STOPPED` state. You can start them with the start rollup jobs API.\n\n## Required authorization\n\n* Cluster privileges: `manage`,`manage_rollup`\n',
      operationId: 'rollup-put-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                CreateRollupJobResponseExample1: { value: '{\n  "acknowledged": true\n}' },
              },
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cron: Schema.String.annotate({
            description:
              'A cron string which defines the intervals when the rollup job should be executed. When the interval\ntriggers, the indexer attempts to rollup the data in the index pattern. The cron pattern is unrelated\nto the time interval of the data being rolled up. For example, you may wish to create hourly rollups\nof your document but to only run the indexer on a daily basis at midnight, as defined by the cron. The\ncron pattern is defined just like a Watcher cron schedule.',
          }),
          groups: RollupTypesGroupingsSchema.annotate({
            description:
              'Defines the grouping fields and aggregations that are defined for this rollup job. These fields will then be\navailable later for aggregating into buckets. These aggs and fields can be used in any combination. Think of\nthe groups configuration as defining a set of tools that can later be used in aggregations to partition the\ndata. Unlike raw data, we have to think ahead to which fields and aggregations might be used. Rollups provide\nenough flexibility that you simply need to determine which fields are needed, not in what order they are needed.',
          }),
          index_pattern: Schema.String.annotate({
            description:
              'The index or index pattern to roll up. Supports wildcard-style patterns (`logstash-*`). The job attempts to\nrollup the entire index or index-pattern.',
          }),
          metrics: Schema.optionalKey(
            Schema.Array(RollupTypesFieldMetricSchema).annotate({
              description:
                'Defines the metrics to collect for each grouping tuple. By default, only the doc_counts are collected for each\ngroup. To make rollup useful, you will often add metrics like averages, mins, maxes, etc. Metrics are defined\non a per-field basis and for each field you configure which metric should be collected.',
            }),
          ),
          page_size: Schema.Number.annotate({
            description:
              'The number of bucket results that are processed on each iteration of the rollup indexer. A larger value tends\nto execute faster, but requires more memory during processing. This value has no effect on how the data is\nrolled up; it is merely used for tweaking the speed or memory cost of the indexer.',
          }),
          rollup_index: TypesIndexNameSchema.annotate({
            description:
              'The index that contains the rollup results. The index can be shared with other rollup jobs. The data is stored so that it doesn’t interfere with unrelated jobs.',
          }),
          timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('20s')),
          ).annotate({ description: 'Time to wait for the request to complete.' }),
          headers: Schema.optionalKey(TypesHttpHeadersSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_rollup/job/:id',
    describeRoute({
      tags: ['rollup'],
      summary: 'Delete a rollup job',
      description:
        'A job must be stopped before it can be deleted.\nIf you attempt to delete a started job, an error occurs.\nSimilarly, if you attempt to delete a nonexistent job, an exception occurs.\n\nIMPORTANT: When you delete a job, you remove only the process that is actively monitoring and rolling up data.\nThe API does not delete any previously rolled up data.\nThis is by design; a user may wish to roll up a static data set.\nBecause the data set is static, after it has been fully rolled up there is no need to keep the indexing rollup job around (as there will be no new data).\nThus the job can be deleted, leaving behind the rolled up data for analysis.\nIf you wish to also remove the rollup data and the rollup index contains the data for only a single job, you can delete the whole rollup index.\nIf the rollup index stores data from several jobs, you must issue a delete-by-query that targets the rollup job\'s identifier in the rollup index. For example:\n\n```\nPOST my_rollup_index/_delete_by_query\n{\n  "query": {\n    "term": {\n      "_rollup.id": "the_rollup_job_id"\n    }\n  }\n}\n```\n\n## Required authorization\n\n* Cluster privileges: `manage_rollup`\n',
      operationId: 'rollup-delete-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    acknowledged: Schema.Boolean,
                    task_failures: Schema.optionalKey(Schema.Array(TypesTaskFailureSchema)),
                  }),
                ),
              ),
              examples: {
                DeleteRollupJobResponseExample1: {
                  description: 'A successful response from `DELETE _rollup/job/sensor`.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_rollup/job',
    describeRoute({
      tags: ['rollup'],
      summary: 'Get rollup job information',
      description:
        'Get the configuration, stats, and status of rollup jobs.\n\nNOTE: This API returns only active (both `STARTED` and `STOPPED`) jobs.\nIf a job was created, ran for a while, then was deleted, the API does not return any details about it.\nFor details about a historical rollup job, the rollup capabilities API may be more useful.\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-jobs-1',
      responses: { '200': RollupGetJobs200Response },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_rollup/data/:id',
    describeRoute({
      tags: ['rollup'],
      summary: 'Get the rollup job capabilities',
      description:
        'Get the capabilities of any rollup jobs that have been configured for a specific index or index pattern.\n\nThis API is useful because a rollup job is often configured to rollup only a subset of fields from the source index.\nFurthermore, only certain aggregations can be configured for various fields, leading to a limited subset of functionality depending on that configuration.\nThis API enables you to inspect an index and determine:\n\n1. Does this index have associated rollup data somewhere in the cluster?\n2. If yes to the first question, what fields were rolled up, what aggregations can be performed, and where does the data live?\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-rollup-caps',
      responses: { '200': RollupGetRollupCaps200Response },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_rollup/data',
    describeRoute({
      tags: ['rollup'],
      summary: 'Get the rollup job capabilities',
      description:
        'Get the capabilities of any rollup jobs that have been configured for a specific index or index pattern.\n\nThis API is useful because a rollup job is often configured to rollup only a subset of fields from the source index.\nFurthermore, only certain aggregations can be configured for various fields, leading to a limited subset of functionality depending on that configuration.\nThis API enables you to inspect an index and determine:\n\n1. Does this index have associated rollup data somewhere in the cluster?\n2. If yes to the first question, what fields were rolled up, what aggregations can be performed, and where does the data live?\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-rollup-caps-1',
      responses: { '200': RollupGetRollupCaps200Response },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_rollup/job/:id/_start',
    describeRoute({
      tags: ['rollup'],
      summary: 'Start rollup jobs',
      description:
        'If you try to start a job that does not exist, an exception occurs.\nIf you try to start a job that is already started, nothing happens.\n\n## Required authorization\n\n* Cluster privileges: `manage_rollup`\n',
      operationId: 'rollup-start-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ started: Schema.Boolean })),
              ),
              examples: {
                StartRollupJobResponseExample1: {
                  description: 'A successful response from `POST _rollup/job/sensor/_start`.',
                  value: '{\n  "started": true\n}',
                },
              },
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_rollup/job/:id/_stop',
    describeRoute({
      tags: ['rollup'],
      summary: 'Stop rollup jobs',
      description:
        'If you try to stop a job that does not exist, an exception occurs.\nIf you try to stop a job that is already stopped, nothing happens.\n\nSince only a stopped job can be deleted, it can be useful to block the API until the indexer has fully stopped.\nThis is accomplished with the `wait_for_completion` query parameter, and optionally a timeout. For example:\n\n```\nPOST _rollup/job/sensor/_stop?wait_for_completion=true&timeout=10s\n```\nThe parameter blocks the API call from returning until either the job has moved to STOPPED or the specified time has elapsed.\nIf the specified time elapses without the job moving to STOPPED, a timeout exception occurs.\n\n## Required authorization\n\n* Cluster privileges: `manage_rollup`\n',
      operationId: 'rollup-stop-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ stopped: Schema.Boolean })),
              ),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          wait_for_completion: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
