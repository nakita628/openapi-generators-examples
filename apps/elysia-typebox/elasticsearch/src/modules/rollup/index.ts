import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesHttpHeadersSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesNodeIdSchema,
  TypesTaskFailureSchema,
  TypesTimeZoneSchema,
  TypesUnitMillisSchema,
  RollupTypesDateHistogramGroupingSchema,
  RollupTypesFieldMetricSchema,
  RollupTypesGroupingsSchema,
  RollupTypesHistogramGroupingSchema,
  RollupTypesMetricSchema,
  RollupTypesTermsGroupingSchema,
  RollupGetJobsIndexingJobStateSchema,
  RollupGetJobsRollupJobSchema,
  RollupGetJobsRollupJobConfigurationSchema,
  RollupGetJobsRollupJobStatsSchema,
  RollupGetJobsRollupJobStatusSchema,
  RollupGetRollupCapsRollupCapabilitiesSchema,
  RollupGetRollupCapsRollupCapabilitySummarySchema,
  RollupGetRollupCapsRollupFieldSummarySchema,
  RollupGetRollupIndexCapsIndexCapabilitiesSchema,
  RollupGetRollupIndexCapsRollupJobSummarySchema,
  RollupGetRollupIndexCapsRollupJobSummaryFieldSchema,
} from '../../components/schemas'
import { RollupModel } from './model'

export const rollup = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesDuration: TypesDurationSchema,
    TypesDurationValueUnitMillis: TypesDurationValueUnitMillisSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesField: TypesFieldSchema,
    TypesFields: TypesFieldsSchema,
    TypesHttpHeaders: TypesHttpHeadersSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesNodeId: TypesNodeIdSchema,
    TypesTaskFailure: TypesTaskFailureSchema,
    TypesTimeZone: TypesTimeZoneSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    RollupTypesDateHistogramGrouping: RollupTypesDateHistogramGroupingSchema,
    RollupTypesFieldMetric: RollupTypesFieldMetricSchema,
    RollupTypesGroupings: RollupTypesGroupingsSchema,
    RollupTypesHistogramGrouping: RollupTypesHistogramGroupingSchema,
    RollupTypesMetric: RollupTypesMetricSchema,
    RollupTypesTermsGrouping: RollupTypesTermsGroupingSchema,
    RollupGetJobsIndexingJobState: RollupGetJobsIndexingJobStateSchema,
    RollupGetJobsRollupJob: RollupGetJobsRollupJobSchema,
    RollupGetJobsRollupJobConfiguration: RollupGetJobsRollupJobConfigurationSchema,
    RollupGetJobsRollupJobStats: RollupGetJobsRollupJobStatsSchema,
    RollupGetJobsRollupJobStatus: RollupGetJobsRollupJobStatusSchema,
    RollupGetRollupCapsRollupCapabilities: RollupGetRollupCapsRollupCapabilitiesSchema,
    RollupGetRollupCapsRollupCapabilitySummary: RollupGetRollupCapsRollupCapabilitySummarySchema,
    RollupGetRollupCapsRollupFieldSummary: RollupGetRollupCapsRollupFieldSummarySchema,
    RollupGetRollupIndexCapsIndexCapabilities: RollupGetRollupIndexCapsIndexCapabilitiesSchema,
    RollupGetRollupIndexCapsRollupJobSummary: RollupGetRollupIndexCapsRollupJobSummarySchema,
    RollupGetRollupIndexCapsRollupJobSummaryField:
      RollupGetRollupIndexCapsRollupJobSummaryFieldSchema,
  })
  .get('/_rollup/job/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RollupModel.rollupGetJobsParams,
    response: { 200: RollupModel.rollupGetJobsResponse200 },
    detail: {
      tags: ['rollup'],
      summary: 'Get rollup job information',
      description:
        'Get the configuration, stats, and status of rollup jobs.\n\nNOTE: This API returns only active (both `STARTED` and `STOPPED`) jobs.\nIf a job was created, ran for a while, then was deleted, the API does not return any details about it.\nFor details about a historical rollup job, the rollup capabilities API may be more useful.\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-jobs',
    },
  })
  .put('/_rollup/job/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RollupModel.rollupPutJobParams,
    body: RollupModel.rollupPutJobBody,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['rollup'],
      summary: 'Create a rollup job',
      description:
        'WARNING: From 8.15.0, calling this API in a cluster with no rollup usage will fail with a message about the deprecation and planned removal of rollup features. A cluster needs to contain either a rollup job or a rollup index in order for this API to be allowed to run.\n\nThe rollup job configuration contains all the details about how the job should run, when it indexes documents, and what future queries will be able to run against the rollup index.\n\nThere are three main sections to the job configuration: the logistical details about the job (for example, the cron schedule), the fields that are used for grouping, and what metrics to collect for each group.\n\nJobs are created in a `STOPPED` state. You can start them with the start rollup jobs API.\n\n## Required authorization\n\n* Cluster privileges: `manage`,`manage_rollup`\n',
      operationId: 'rollup-put-job',
    },
  })
  .delete('/_rollup/job/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RollupModel.rollupDeleteJobParams,
    response: { 200: RollupModel.rollupDeleteJobResponse200 },
    detail: {
      tags: ['rollup'],
      summary: 'Delete a rollup job',
      description:
        'A job must be stopped before it can be deleted.\nIf you attempt to delete a started job, an error occurs.\nSimilarly, if you attempt to delete a nonexistent job, an exception occurs.\n\nIMPORTANT: When you delete a job, you remove only the process that is actively monitoring and rolling up data.\nThe API does not delete any previously rolled up data.\nThis is by design; a user may wish to roll up a static data set.\nBecause the data set is static, after it has been fully rolled up there is no need to keep the indexing rollup job around (as there will be no new data).\nThus the job can be deleted, leaving behind the rolled up data for analysis.\nIf you wish to also remove the rollup data and the rollup index contains the data for only a single job, you can delete the whole rollup index.\nIf the rollup index stores data from several jobs, you must issue a delete-by-query that targets the rollup job\'s identifier in the rollup index. For example:\n\n```\nPOST my_rollup_index/_delete_by_query\n{\n  "query": {\n    "term": {\n      "_rollup.id": "the_rollup_job_id"\n    }\n  }\n}\n```\n\n## Required authorization\n\n* Cluster privileges: `manage_rollup`\n',
      operationId: 'rollup-delete-job',
    },
  })
  .get('/_rollup/job', () => { throw new Error('Not implemented') }, {
    response: { 200: RollupModel.rollupGetJobs1Response200 },
    detail: {
      tags: ['rollup'],
      summary: 'Get rollup job information',
      description:
        'Get the configuration, stats, and status of rollup jobs.\n\nNOTE: This API returns only active (both `STARTED` and `STOPPED`) jobs.\nIf a job was created, ran for a while, then was deleted, the API does not return any details about it.\nFor details about a historical rollup job, the rollup capabilities API may be more useful.\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-jobs-1',
    },
  })
  .get('/_rollup/data/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RollupModel.rollupGetRollupCapsParams,
    response: { 200: RollupModel.rollupGetRollupCapsResponse200 },
    detail: {
      tags: ['rollup'],
      summary: 'Get the rollup job capabilities',
      description:
        'Get the capabilities of any rollup jobs that have been configured for a specific index or index pattern.\n\nThis API is useful because a rollup job is often configured to rollup only a subset of fields from the source index.\nFurthermore, only certain aggregations can be configured for various fields, leading to a limited subset of functionality depending on that configuration.\nThis API enables you to inspect an index and determine:\n\n1. Does this index have associated rollup data somewhere in the cluster?\n2. If yes to the first question, what fields were rolled up, what aggregations can be performed, and where does the data live?\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-rollup-caps',
    },
  })
  .get('/_rollup/data', () => { throw new Error('Not implemented') }, {
    response: { 200: RollupModel.rollupGetRollupCaps1Response200 },
    detail: {
      tags: ['rollup'],
      summary: 'Get the rollup job capabilities',
      description:
        'Get the capabilities of any rollup jobs that have been configured for a specific index or index pattern.\n\nThis API is useful because a rollup job is often configured to rollup only a subset of fields from the source index.\nFurthermore, only certain aggregations can be configured for various fields, leading to a limited subset of functionality depending on that configuration.\nThis API enables you to inspect an index and determine:\n\n1. Does this index have associated rollup data somewhere in the cluster?\n2. If yes to the first question, what fields were rolled up, what aggregations can be performed, and where does the data live?\n\n## Required authorization\n\n* Cluster privileges: `monitor_rollup`\n',
      operationId: 'rollup-get-rollup-caps-1',
    },
  })
  .get('/:alias/_rollup/data', ({ params }) => { throw new Error('Not implemented') }, {
    params: RollupModel.rollupGetRollupIndexCapsParams,
    response: { 200: RollupModel.rollupGetRollupIndexCapsResponse200 },
    detail: {
      tags: ['rollup'],
      summary: 'Get the rollup index capabilities',
      description:
        'Get the rollup capabilities of all jobs inside of a rollup index.\nA single rollup index may store the data for multiple rollup jobs and may have a variety of capabilities depending on those jobs. This API enables you to determine:\n\n* What jobs are stored in an index (or indices specified via a pattern)?\n* What target indices were rolled up, what fields were used in those rollups, and what aggregations can be performed on each job?\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'rollup-get-rollup-index-caps',
    },
  })
  .post('/_rollup/job/:id/_start', ({ params }) => { throw new Error('Not implemented') }, {
    params: RollupModel.rollupStartJobParams,
    response: { 200: RollupModel.rollupStartJobResponse200 },
    detail: {
      tags: ['rollup'],
      summary: 'Start rollup jobs',
      description:
        'If you try to start a job that does not exist, an exception occurs.\nIf you try to start a job that is already started, nothing happens.\n\n## Required authorization\n\n* Cluster privileges: `manage_rollup`\n',
      operationId: 'rollup-start-job',
    },
  })
  .post('/_rollup/job/:id/_stop', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RollupModel.rollupStopJobParams,
    query: RollupModel.rollupStopJobQuery,
    response: { 200: RollupModel.rollupStopJobResponse200 },
    detail: {
      tags: ['rollup'],
      summary: 'Stop rollup jobs',
      description:
        'If you try to stop a job that does not exist, an exception occurs.\nIf you try to stop a job that is already stopped, nothing happens.\n\nSince only a stopped job can be deleted, it can be useful to block the API until the indexer has fully stopped.\nThis is accomplished with the `wait_for_completion` query parameter, and optionally a timeout. For example:\n\n```\nPOST _rollup/job/sensor/_stop?wait_for_completion=true&timeout=10s\n```\nThe parameter blocks the API call from returning until either the job has moved to STOPPED or the specified time has elapsed.\nIf the specified time elapses without the job moving to STOPPED, a timeout exception occurs.\n\n## Required authorization\n\n* Cluster privileges: `manage_rollup`\n',
      operationId: 'rollup-stop-job',
    },
  })
