import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JobTypeSchema = v.pipe(
  v.picklist(['SUBMISSION', 'DRIVER']),
  v.description('An enumeration for describing the different job types.'),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const DriverInfoSchema = v.pipe(
  v.nullable(
    v.object({
      id: v.pipe(v.string(), v.description('The id of the driver')),
      node_ip_address: v.pipe(
        v.string(),
        v.description('The ip address of the node the driver is running on'),
      ),
      pid: v.pipe(v.string(), v.description('The pid of the worker process the driver is using.')),
    }),
  ),
  v.description('A class for recording information about the driver related to the job.'),
)

export type DriverInfo = v.InferOutput<typeof DriverInfoSchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['PENDING', 'RUNNING', 'STOPPED', 'SUCCEEDED', 'FAILED']),
  v.description('An enumeration for describing the status of a job.'),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobDetailsSchema = v.pipe(
  v.object({
    type: v.pipe(JobTypeSchema, v.description('The type of job.')),
    entrypoint: v.pipe(v.string(), v.description('The entrypoint command for this job.')),
    job_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The job id. An id that is created for every job that is launched in Ray. This id can be used to fetch data about jobs using Ray core APIs.',
        ),
      ),
    ),
    submission_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A submission id is an id created for every submission job. This id can be used to fetch data about jobs using the job submission APIs.',
        ),
      ),
    ),
    driver_info: v.optional(
      v.pipe(
        v.nullable(DriverInfoSchema),
        v.description(
          'The driver related to this job. For submission jobs, it is the last driver launched by that job submission, or None if there is no driver.',
        ),
      ),
    ),
    status: v.pipe(JobStatusSchema, v.description('The status of the job.')),
    message: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A message describing the status in more detail.'),
      ),
    ),
    error_type: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Internal error, user script error')),
    ),
    start_time: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The time when the job was started. A Unix timestamp in ms.'),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The time when the job moved into a terminal state. A Unix timestamp in ms.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Arbitrary user-provided metadata for the job.'),
      ),
    ),
    runtime_env: v.optional(
      v.pipe(v.nullable(v.object({})), v.description('The runtime environment for the job.')),
    ),
    driver_agent_http_address: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Driver agent http address.')),
    ),
    driver_node_id: v.optional(v.pipe(v.nullable(v.string()), v.description('Driver node id.'))),
  }),
  v.description('Job data with extra details about its driver and its submission.'),
)

export type JobDetails = v.InferOutput<typeof JobDetailsSchema>

export const JobSubmitRequestSchema = v.object({
  entrypoint: v.pipe(
    v.string(),
    v.description("Command to start execution, ex: 'python script.py'"),
  ),
  submission_id: v.optional(
    v.pipe(v.string(), v.description('Optional submission_id to specify for the job.')),
  ),
  job_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional job_id to specify for the job.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  runtime_env: v.optional(
    v.pipe(v.object({}), v.description('The runtime environment for the job.')),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Arbitrary user-provided metadata for the job.'),
    ),
  ),
  entrypoint_num_cpus: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Number of CPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
      ),
    ),
  ),
  entrypoint_num_gpus: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Number of GPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
      ),
    ),
  ),
  entrypoint_memory: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The quantity of memory to reserve for the execution of the entrypoint command, separately from any tasks or actors launched by it.',
      ),
    ),
  ),
  entrypoint_resources: v.optional(
    v.pipe(
      v.record(v.string(), v.number()),
      v.description(
        'The quantity of various custom resources to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
      ),
    ),
  ),
})

export type JobSubmitRequest = v.InferOutput<typeof JobSubmitRequestSchema>

export const JobSubmitResponseSchema = v.partial(
  v.object({
    job_id: v.pipe(
      v.string(),
      v.description('The ID of the submitted job.\n'),
      v.metadata({ deprecated: true }),
    ),
    submission_id: v.pipe(v.string(), v.description('The ID of the submitted job.\n')),
  }),
)

export type JobSubmitResponse = v.InferOutput<typeof JobSubmitResponseSchema>

export const getApiVersionHandler = defineHandler({
  response: v.partial(
    v.object({
      version: v.pipe(
        v.string(),
        v.description('The version of the Ray Jobs API running on the server.'),
      ),
      ray_version: v.pipe(v.string(), v.description('The version of Ray running on the server.')),
      ray_commit: v.pipe(v.string(), v.description('The commit of Ray running on the server.')),
    }),
  ),
})

export const getApiJobsHandler = defineHandler({ response: v.array(JobDetailsSchema) })

export const postApiJobsHandler = defineHandler({
  json: JobSubmitRequestSchema,
  response: JobSubmitResponseSchema,
})

export const getApiJobsSubmissionIdHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
  response: JobDetailsSchema,
})

export const deleteApiJobsSubmissionIdHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
  response: v.partial(
    v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the job was deleted.')) }),
  ),
})

export const postApiJobsSubmissionIdStopHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
  response: v.partial(
    v.object({ stopped: v.pipe(v.boolean(), v.description('Whether the job was stopped.')) }),
  ),
})

export const getApiJobsSubmissionIdLogsHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
  response: v.partial(
    v.object({ logs: v.pipe(v.string(), v.description('The logs of the job.')) }),
  ),
})

export const getApiJobsSubmissionIdLogsTailHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
})
