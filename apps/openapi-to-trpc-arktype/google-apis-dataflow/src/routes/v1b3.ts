import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteSnapshotResponseSchema,
  EnvironmentSchema,
  ExecutionStageStateSchema,
  GetDebugConfigResponseSchema,
  GetTemplateResponseSchema,
  JobExecutionDetailsSchema,
  JobExecutionInfoSchema,
  JobMetadataSchema,
  JobMetricsSchema,
  JobSchema,
  LaunchFlexTemplateParameterSchema,
  LaunchFlexTemplateResponseSchema,
  LaunchTemplateResponseSchema,
  LeaseWorkItemResponseSchema,
  ListJobMessagesResponseSchema,
  ListJobsResponseSchema,
  ListSnapshotsResponseSchema,
  PipelineDescriptionSchema,
  ReportWorkItemStatusResponseSchema,
  RuntimeEnvironmentSchema,
  SendDebugCaptureResponseSchema,
  SendWorkerMessagesResponseSchema,
  SnapshotSchema,
  StageExecutionDetailsSchema,
  StepSchema,
  WorkItemStatusSchema,
  WorkerMessageSchema,
} from '../components'

const t = initTRPC.create()

export const v1b3Router = t.router({
  postV1b3ProjectsProjectIdWorkerMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'location?': type('string').describe(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
        ),
        'workerMessages?': type(WorkerMessageSchema)
          .array()
          .describe('The WorkerMessages to send.'),
      }),
    )
    .output(SendWorkerMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'filter?': "'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'",
        'location?': 'string',
        'name?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'view?':
          "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'location?': 'string',
        'replaceJobId?': 'string',
        'view?':
          "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
        'clientRequestId?': type('string').describe(
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
        ),
        'createTime?': type('string').describe(
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
        ),
        'createdFromSnapshotId?': type('string').describe(
          "If this is specified, the job's initial state is populated from the given snapshot.",
        ),
        'currentState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
        'currentStateTime?': type('string').describe(
          'The timestamp associated with the current state.',
        ),
        'environment?': EnvironmentSchema.describe('The environment for the job.'),
        'executionInfo?': JobExecutionInfoSchema.describe('Deprecated.'),
        'id?': type('string').describe(
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
        ),
        'jobMetadata?': JobMetadataSchema.describe(
          'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
        ),
        'name?': type('string').describe(
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
        'pipelineDescription?': PipelineDescriptionSchema.describe(
          'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
        ),
        'replacedByJobId?': type('string').describe(
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
        ),
        'requestedState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
        ),
        'satisfiesPzs?': type('boolean').describe(
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
        ),
        'stageStates?': type(ExecutionStageStateSchema)
          .array()
          .describe(
            'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          ),
        'startTime?': type('string').describe(
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
        ),
        'steps?': type(StepSchema)
          .array()
          .describe(
            'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          ),
        'stepsLocation?': type('string').describe(
          'The Cloud Storage location where the steps are stored.',
        ),
        'tempFiles?': type('string[]').describe(
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
        'transformNameMapping?': type({ '[string]': 'string' }).describe(
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
        ),
        'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
          'The type of Cloud Dataflow job.',
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'location?': 'string',
        'view?':
          "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1b3ProjectsProjectIdJobsJobId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'location?': 'string',
        'updateMask?': 'string',
        'clientRequestId?': type('string').describe(
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
        ),
        'createTime?': type('string').describe(
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
        ),
        'createdFromSnapshotId?': type('string').describe(
          "If this is specified, the job's initial state is populated from the given snapshot.",
        ),
        'currentState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
        'currentStateTime?': type('string').describe(
          'The timestamp associated with the current state.',
        ),
        'environment?': EnvironmentSchema.describe('The environment for the job.'),
        'executionInfo?': JobExecutionInfoSchema.describe('Deprecated.'),
        'id?': type('string').describe(
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
        ),
        'jobMetadata?': JobMetadataSchema.describe(
          'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
        ),
        'name?': type('string').describe(
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
        'pipelineDescription?': PipelineDescriptionSchema.describe(
          'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
        ),
        'replaceJobId?': type('string').describe(
          'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
        ),
        'replacedByJobId?': type('string').describe(
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
        ),
        'requestedState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
        ),
        'satisfiesPzs?': type('boolean').describe(
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
        ),
        'stageStates?': type(ExecutionStageStateSchema)
          .array()
          .describe(
            'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          ),
        'startTime?': type('string').describe(
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
        ),
        'steps?': type(StepSchema)
          .array()
          .describe(
            'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          ),
        'stepsLocation?': type('string').describe(
          'The Cloud Storage location where the steps are stored.',
        ),
        'tempFiles?': type('string[]').describe(
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
        'transformNameMapping?': type({ '[string]': 'string' }).describe(
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
        ),
        'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
          'The type of Cloud Dataflow job.',
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdDebugGetConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'componentId?': type('string').describe(
          'The internal component id for which debug configuration is requested.',
        ),
        'location?': type('string').describe(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
        ),
        'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
      }),
    )
    .output(GetDebugConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdDebugSendCapture: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'componentId?': type('string').describe(
          'The internal component id for which debug information is sent.',
        ),
        'data?': type('string').describe('The encoded debug information.'),
        'dataFormat?': type(
          "'DATA_FORMAT_UNSPECIFIED' | 'RAW' | 'JSON' | 'ZLIB' | 'BROTLI'",
        ).describe('Format for the data field above (id=5).'),
        'location?': type('string').describe(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
        ),
        'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
      }),
    )
    .output(SendDebugCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobIdMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'endTime?': 'string',
        'location?': 'string',
        'minimumImportance?':
          "'JOB_MESSAGE_IMPORTANCE_UNKNOWN' | 'JOB_MESSAGE_DEBUG' | 'JOB_MESSAGE_DETAILED' | 'JOB_MESSAGE_BASIC' | 'JOB_MESSAGE_WARNING' | 'JOB_MESSAGE_ERROR'",
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'startTime?': 'string',
      }),
    )
    .output(ListJobMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobIdMetrics: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'location?': 'string',
        'startTime?': 'string',
      }),
    )
    .output(JobMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsLease: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
        'location?': type('string').describe(
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
        ),
        'requestedLeaseDuration?': type('string').describe('The initial lease period.'),
        'unifiedWorkerRequest?': type({
          '[string]': type('unknown').describe(
            'Properties of the object. Contains field @type with type URL.',
          ),
        }).describe('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
        'workItemTypes?': type('string[]').describe('Filter for WorkItem type.'),
        'workerCapabilities?': type('string[]').describe(
          'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
        ),
        'workerId?': type('string').describe(
          'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
        ),
      }),
    )
    .output(LeaseWorkItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatus: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
        'location?': type('string').describe(
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
        ),
        'unifiedWorkerRequest?': type({
          '[string]': type('unknown').describe(
            'Properties of the object. Contains field @type with type URL.',
          ),
        }).describe('Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.'),
        'workItemStatuses?': type(WorkItemStatusSchema)
          .array()
          .describe(
            'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
          ),
        'workerId?': type('string').describe(
          'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
        ),
      }),
    )
    .output(ReportWorkItemStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdSnapshot: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        jobId: 'string',
        'description?': type('string').describe(
          'User specified description of the snapshot. Maybe empty.',
        ),
        'location?': type('string').describe('The location that contains this job.'),
        'snapshotSources?': type('boolean').describe(
          'If true, perform snapshots for sources which support this.',
        ),
        'ttl?': type('string').describe('TTL for the snapshot.'),
      }),
    )
    .output(SnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsAggregated: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'filter?': "'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'",
        'location?': 'string',
        'name?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'view?':
          "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationWorkerMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'workerMessages?': type(WorkerMessageSchema)
          .array()
          .describe('The WorkerMessages to send.'),
      }),
    )
    .output(SendWorkerMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'launchParameter?': LaunchFlexTemplateParameterSchema.describe(
          'Required. Parameter to launch a job form Flex Template.',
        ),
        'validateOnly?': type('boolean').describe(
          'If true, the request is validated but not actually executed. Defaults to false.',
        ),
      }),
    )
    .output(LaunchFlexTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'filter?': "'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'",
        'name?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'view?':
          "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'replaceJobId?': 'string',
        'view?':
          "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
        'clientRequestId?': type('string').describe(
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
        ),
        'createTime?': type('string').describe(
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
        ),
        'createdFromSnapshotId?': type('string').describe(
          "If this is specified, the job's initial state is populated from the given snapshot.",
        ),
        'currentState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
        'currentStateTime?': type('string').describe(
          'The timestamp associated with the current state.',
        ),
        'environment?': EnvironmentSchema.describe('The environment for the job.'),
        'executionInfo?': JobExecutionInfoSchema.describe('Deprecated.'),
        'id?': type('string').describe(
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
        ),
        'jobMetadata?': JobMetadataSchema.describe(
          'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
        ),
        'name?': type('string').describe(
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
        'pipelineDescription?': PipelineDescriptionSchema.describe(
          'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
        ),
        'replacedByJobId?': type('string').describe(
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
        ),
        'requestedState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
        ),
        'satisfiesPzs?': type('boolean').describe(
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
        ),
        'stageStates?': type(ExecutionStageStateSchema)
          .array()
          .describe(
            'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          ),
        'startTime?': type('string').describe(
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
        ),
        'steps?': type(StepSchema)
          .array()
          .describe(
            'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          ),
        'stepsLocation?': type('string').describe(
          'The Cloud Storage location where the steps are stored.',
        ),
        'tempFiles?': type('string[]').describe(
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
        'transformNameMapping?': type({ '[string]': 'string' }).describe(
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
        ),
        'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
          'The type of Cloud Dataflow job.',
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'view?':
          "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1b3ProjectsProjectIdLocationsLocationJobsJobId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'updateMask?': 'string',
        'clientRequestId?': type('string').describe(
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
        ),
        'createTime?': type('string').describe(
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
        ),
        'createdFromSnapshotId?': type('string').describe(
          "If this is specified, the job's initial state is populated from the given snapshot.",
        ),
        'currentState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
        'currentStateTime?': type('string').describe(
          'The timestamp associated with the current state.',
        ),
        'environment?': EnvironmentSchema.describe('The environment for the job.'),
        'executionInfo?': JobExecutionInfoSchema.describe('Deprecated.'),
        'id?': type('string').describe(
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
        ),
        'jobMetadata?': JobMetadataSchema.describe(
          'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
        ),
        'name?': type('string').describe(
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
        'pipelineDescription?': PipelineDescriptionSchema.describe(
          'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
        ),
        'replaceJobId?': type('string').describe(
          'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
        ),
        'replacedByJobId?': type('string').describe(
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
        ),
        'requestedState?': type(
          "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
        ).describe(
          "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
        ),
        'satisfiesPzs?': type('boolean').describe(
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
        ),
        'stageStates?': type(ExecutionStageStateSchema)
          .array()
          .describe(
            'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          ),
        'startTime?': type('string').describe(
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
        ),
        'steps?': type(StepSchema)
          .array()
          .describe(
            'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          ),
        'stepsLocation?': type('string').describe(
          'The Cloud Storage location where the steps are stored.',
        ),
        'tempFiles?': type('string[]').describe(
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
        'transformNameMapping?': type({ '[string]': 'string' }).describe(
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
        ),
        'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
          'The type of Cloud Dataflow job.',
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'componentId?': type('string').describe(
          'The internal component id for which debug configuration is requested.',
        ),
        'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
      }),
    )
    .output(GetDebugConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCapture: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'componentId?': type('string').describe(
          'The internal component id for which debug information is sent.',
        ),
        'data?': type('string').describe('The encoded debug information.'),
        'dataFormat?': type(
          "'DATA_FORMAT_UNSPECIFIED' | 'RAW' | 'JSON' | 'ZLIB' | 'BROTLI'",
        ).describe('Format for the data field above (id=5).'),
        'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
      }),
    )
    .output(SendDebugCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(JobExecutionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'endTime?': 'string',
        'minimumImportance?':
          "'JOB_MESSAGE_IMPORTANCE_UNKNOWN' | 'JOB_MESSAGE_DEBUG' | 'JOB_MESSAGE_DETAILED' | 'JOB_MESSAGE_BASIC' | 'JOB_MESSAGE_WARNING' | 'JOB_MESSAGE_ERROR'",
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'startTime?': 'string',
      }),
    )
    .output(ListJobMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'startTime?': 'string',
      }),
    )
    .output(JobMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        stageId: 'string',
        'endTime?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'startTime?': 'string',
      }),
    )
    .output(StageExecutionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLease: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
        'requestedLeaseDuration?': type('string').describe('The initial lease period.'),
        'unifiedWorkerRequest?': type({
          '[string]': type('unknown').describe(
            'Properties of the object. Contains field @type with type URL.',
          ),
        }).describe('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
        'workItemTypes?': type('string[]').describe('Filter for WorkItem type.'),
        'workerCapabilities?': type('string[]').describe(
          'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
        ),
        'workerId?': type('string').describe(
          'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
        ),
      }),
    )
    .output(LeaseWorkItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatus: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
        'unifiedWorkerRequest?': type({
          '[string]': type('unknown').describe(
            'Properties of the object. Contains field @type with type URL.',
          ),
        }).describe('Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.'),
        'workItemStatuses?': type(WorkItemStatusSchema)
          .array()
          .describe(
            'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
          ),
        'workerId?': type('string').describe(
          'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
        ),
      }),
    )
    .output(ReportWorkItemStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshot: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        'description?': type('string').describe(
          'User specified description of the snapshot. Maybe empty.',
        ),
        'snapshotSources?': type('boolean').describe(
          'If true, perform snapshots for sources which support this.',
        ),
        'ttl?': type('string').describe('TTL for the snapshot.'),
      }),
    )
    .output(SnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationSnapshots: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'jobId?': 'string',
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        snapshotId: 'string',
      }),
    )
    .output(SnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        snapshotId: 'string',
      }),
    )
    .output(DeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationTemplates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'environment?': RuntimeEnvironmentSchema.describe('The runtime environment for the job.'),
        'gcsPath?': type('string').describe(
          'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
        ),
        'jobName?': type('string').describe('Required. The job name to use for the created job.'),
        'parameters?': type({ '[string]': 'string' }).describe(
          'The runtime parameters to pass to the job.',
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationTemplatesGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'gcsPath?': 'string',
        'view?': "'METADATA_ONLY'",
      }),
    )
    .output(GetTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        location: 'string',
        'dynamicTemplate.gcsPath?': 'string',
        'dynamicTemplate.stagingLocation?': 'string',
        'gcsPath?': 'string',
        'validateOnly?': 'boolean',
        'environment?': RuntimeEnvironmentSchema.describe('The runtime environment for the job.'),
        'jobName?': type('string').describe(
          'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
        'parameters?': type({ '[string]': 'string' }).describe(
          'The runtime parameters to pass to the job.',
        ),
        'transformNameMapping?': type({ '[string]': 'string' }).describe(
          'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
        ),
        'update?': type('boolean').describe(
          'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
        ),
      }),
    )
    .output(LaunchTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdSnapshots: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'jobId?': 'string',
        'location?': 'string',
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1b3ProjectsProjectIdSnapshots: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'location?': 'string',
        'snapshotId?': 'string',
      }),
    )
    .output(DeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdSnapshotsSnapshotId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        snapshotId: 'string',
        'location?': 'string',
      }),
    )
    .output(SnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdTemplates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'environment?': RuntimeEnvironmentSchema.describe('The runtime environment for the job.'),
        'gcsPath?': type('string').describe(
          'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
        ),
        'jobName?': type('string').describe('Required. The job name to use for the created job.'),
        'location?': type('string').describe(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
        ),
        'parameters?': type({ '[string]': 'string' }).describe(
          'The runtime parameters to pass to the job.',
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdTemplatesGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'gcsPath?': 'string',
        'location?': 'string',
        'view?': "'METADATA_ONLY'",
      }),
    )
    .output(GetTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdTemplatesLaunch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'dynamicTemplate.gcsPath?': 'string',
        'dynamicTemplate.stagingLocation?': 'string',
        'gcsPath?': 'string',
        'location?': 'string',
        'validateOnly?': 'boolean',
        'environment?': RuntimeEnvironmentSchema.describe('The runtime environment for the job.'),
        'jobName?': type('string').describe(
          'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
        'parameters?': type({ '[string]': 'string' }).describe(
          'The runtime parameters to pass to the job.',
        ),
        'transformNameMapping?': type({ '[string]': 'string' }).describe(
          'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
        ),
        'update?': type('boolean').describe(
          'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
        ),
      }),
    )
    .output(LaunchTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
