import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const JobTypeSchema = Schema.Literals(['SUBMISSION', 'DRIVER']).annotate({
  description: 'An enumeration for describing the different job types.',
})

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const DriverInfoSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The id of the driver' }),
    node_ip_address: Schema.String.annotate({
      description: 'The ip address of the node the driver is running on',
    }),
    pid: Schema.String.annotate({
      description: 'The pid of the worker process the driver is using.',
    }),
  }),
).annotate({
  description: 'A class for recording information about the driver related to the job.',
})

export type DriverInfo = Schema.Schema.Type<typeof DriverInfoSchema>

export const JobStatusSchema = Schema.Literals([
  'PENDING',
  'RUNNING',
  'STOPPED',
  'SUCCEEDED',
  'FAILED',
]).annotate({ description: 'An enumeration for describing the status of a job.' })

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const JobDetailsSchema = Schema.Struct({
  type: JobTypeSchema.annotate({ description: 'The type of job.' }),
  entrypoint: Schema.String.annotate({ description: 'The entrypoint command for this job.' }),
  job_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The job id. An id that is created for every job that is launched in Ray. This id can be used to fetch data about jobs using Ray core APIs.',
    }),
  ),
  submission_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A submission id is an id created for every submission job. This id can be used to fetch data about jobs using the job submission APIs.',
    }),
  ),
  driver_info: Schema.optionalKey(
    Schema.NullOr(DriverInfoSchema).annotate({
      description:
        'The driver related to this job. For submission jobs, it is the last driver launched by that job submission, or None if there is no driver.',
    }),
  ),
  status: JobStatusSchema.annotate({ description: 'The status of the job.' }),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A message describing the status in more detail.',
    }),
  ),
  error_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Internal error, user script error' }),
  ),
  start_time: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The time when the job was started. A Unix timestamp in ms.',
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The time when the job moved into a terminal state. A Unix timestamp in ms.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'Arbitrary user-provided metadata for the job.',
    }),
  ),
  runtime_env: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The runtime environment for the job.',
    }),
  ),
  driver_agent_http_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Driver agent http address.' }),
  ),
  driver_node_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Driver node id.' }),
  ),
}).annotate({ description: 'Job data with extra details about its driver and its submission.' })

export type JobDetails = Schema.Schema.Type<typeof JobDetailsSchema>

export const JobSubmitRequestSchema = Schema.Struct({
  entrypoint: Schema.String.annotate({
    description: "Command to start execution, ex: 'python script.py'",
  }),
  submission_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional submission_id to specify for the job.' }),
  ),
  job_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional job_id to specify for the job.',
      jsonSchemaDeprecated: true,
    }),
  ),
  runtime_env: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The runtime environment for the job.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Arbitrary user-provided metadata for the job.',
    }),
  ),
  entrypoint_num_cpus: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number of CPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    }),
  ),
  entrypoint_num_gpus: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number of GPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    }),
  ),
  entrypoint_memory: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of memory to reserve for the execution of the entrypoint command, separately from any tasks or actors launched by it.',
    }),
  ),
  entrypoint_resources: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'The quantity of various custom resources to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    }),
  ),
})

export type JobSubmitRequest = Schema.Schema.Type<typeof JobSubmitRequestSchema>

export const JobSubmitResponseSchema = Schema.Struct({
  job_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the submitted job.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  submission_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the submitted job.\n' }),
  ),
})

export type JobSubmitResponse = Schema.Schema.Type<typeof JobSubmitResponseSchema>

export const getApiVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The version of the Ray Jobs API running on the server.',
        }),
      ),
      ray_version: Schema.optionalKey(
        Schema.String.annotate({ description: 'The version of Ray running on the server.' }),
      ),
      ray_commit: Schema.optionalKey(
        Schema.String.annotate({ description: 'The commit of Ray running on the server.' }),
      ),
    }),
  ),
})

export const getApiJobsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(JobDetailsSchema)),
})

export const postApiJobsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobSubmitRequestSchema),
  response: Schema.toStandardSchemaV1(JobSubmitResponseSchema),
})

export const getApiJobsSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(JobDetailsSchema),
})

export const deleteApiJobsSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleted: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the job was deleted.' }),
      ),
    }),
  ),
})

export const postApiJobsSubmissionIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      stopped: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the job was stopped.' }),
      ),
    }),
  ),
})

export const getApiJobsSubmissionIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      logs: Schema.optionalKey(Schema.String.annotate({ description: 'The logs of the job.' })),
    }),
  ),
})

export const getApiJobsSubmissionIdLogsTailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
})
