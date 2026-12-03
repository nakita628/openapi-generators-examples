import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const JobTypeSchema = z
  .enum(['SUBMISSION', 'DRIVER'])
  .meta({ description: 'An enumeration for describing the different job types.' })

export type JobType = z.infer<typeof JobTypeSchema>

export const DriverInfoSchema = z
  .object({
    id: z.string().meta({ description: 'The id of the driver' }),
    node_ip_address: z
      .string()
      .meta({ description: 'The ip address of the node the driver is running on' }),
    pid: z.string().meta({ description: 'The pid of the worker process the driver is using.' }),
  })
  .nullable()
  .meta({ description: 'A class for recording information about the driver related to the job.' })

export type DriverInfo = z.infer<typeof DriverInfoSchema>

export const JobStatusSchema = z
  .enum(['PENDING', 'RUNNING', 'STOPPED', 'SUCCEEDED', 'FAILED'])
  .meta({ description: 'An enumeration for describing the status of a job.' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobDetailsSchema = z
  .object({
    type: JobTypeSchema.meta({ description: 'The type of job.' }),
    entrypoint: z.string().meta({ description: 'The entrypoint command for this job.' }),
    job_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The job id. An id that is created for every job that is launched in Ray. This id can be used to fetch data about jobs using Ray core APIs.',
      })
      .exactOptional(),
    submission_id: z
      .string()
      .nullable()
      .meta({
        description:
          'A submission id is an id created for every submission job. This id can be used to fetch data about jobs using the job submission APIs.',
      })
      .exactOptional(),
    driver_info: DriverInfoSchema.nullable()
      .meta({
        description:
          'The driver related to this job. For submission jobs, it is the last driver launched by that job submission, or None if there is no driver.',
      })
      .exactOptional(),
    status: JobStatusSchema.meta({ description: 'The status of the job.' }),
    message: z
      .string()
      .nullable()
      .meta({ description: 'A message describing the status in more detail.' })
      .exactOptional(),
    error_type: z
      .string()
      .nullable()
      .meta({ description: 'Internal error, user script error' })
      .exactOptional(),
    start_time: z
      .int()
      .nullable()
      .meta({ description: 'The time when the job was started. A Unix timestamp in ms.' })
      .exactOptional(),
    end_time: z
      .int()
      .nullable()
      .meta({
        description: 'The time when the job moved into a terminal state. A Unix timestamp in ms.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Arbitrary user-provided metadata for the job.' })
      .exactOptional(),
    runtime_env: z
      .object({})
      .nullable()
      .meta({ description: 'The runtime environment for the job.' })
      .exactOptional(),
    driver_agent_http_address: z
      .string()
      .nullable()
      .meta({ description: 'Driver agent http address.' })
      .exactOptional(),
    driver_node_id: z.string().nullable().meta({ description: 'Driver node id.' }).exactOptional(),
  })
  .meta({ description: 'Job data with extra details about its driver and its submission.' })

export type JobDetails = z.infer<typeof JobDetailsSchema>

export const JobSubmitRequestSchema = z.object({
  entrypoint: z
    .string()
    .meta({ description: "Command to start execution, ex: 'python script.py'" }),
  submission_id: z
    .string()
    .meta({ description: 'Optional submission_id to specify for the job.' })
    .exactOptional(),
  job_id: z
    .string()
    .meta({ description: 'Optional job_id to specify for the job.', deprecated: true })
    .exactOptional(),
  runtime_env: z
    .object({})
    .meta({ description: 'The runtime environment for the job.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({ description: 'Arbitrary user-provided metadata for the job.' })
    .exactOptional(),
  entrypoint_num_cpus: z
    .number()
    .meta({
      description:
        'Number of CPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    })
    .exactOptional(),
  entrypoint_num_gpus: z
    .number()
    .meta({
      description:
        'Number of GPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    })
    .exactOptional(),
  entrypoint_memory: z
    .int()
    .meta({
      description:
        'The quantity of memory to reserve for the execution of the entrypoint command, separately from any tasks or actors launched by it.',
    })
    .exactOptional(),
  entrypoint_resources: z
    .record(z.string(), z.number())
    .meta({
      description:
        'The quantity of various custom resources to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    })
    .exactOptional(),
})

export type JobSubmitRequest = z.infer<typeof JobSubmitRequestSchema>

export const JobSubmitResponseSchema = z.object({
  job_id: z
    .string()
    .meta({ description: 'The ID of the submitted job.\n', deprecated: true })
    .exactOptional(),
  submission_id: z.string().meta({ description: 'The ID of the submitted job.\n' }).exactOptional(),
})

export type JobSubmitResponse = z.infer<typeof JobSubmitResponseSchema>

export const getApiVersionHandler = defineHandler({
  response: z.object({
    version: z
      .string()
      .meta({ description: 'The version of the Ray Jobs API running on the server.' })
      .exactOptional(),
    ray_version: z
      .string()
      .meta({ description: 'The version of Ray running on the server.' })
      .exactOptional(),
    ray_commit: z
      .string()
      .meta({ description: 'The commit of Ray running on the server.' })
      .exactOptional(),
  }),
})

export const getApiJobsHandler = defineHandler({ response: z.array(JobDetailsSchema) })

export const postApiJobsHandler = defineHandler({
  json: JobSubmitRequestSchema,
  response: JobSubmitResponseSchema,
})

export const getApiJobsSubmissionIdHandler = defineHandler({
  param: z.object({ submission_id: z.string() }),
  response: JobDetailsSchema,
})

export const deleteApiJobsSubmissionIdHandler = defineHandler({
  param: z.object({ submission_id: z.string() }),
  response: z.object({
    deleted: z.boolean().meta({ description: 'Whether the job was deleted.' }).exactOptional(),
  }),
})

export const postApiJobsSubmissionIdStopHandler = defineHandler({
  param: z.object({ submission_id: z.string() }),
  response: z.object({
    stopped: z.boolean().meta({ description: 'Whether the job was stopped.' }).exactOptional(),
  }),
})

export const getApiJobsSubmissionIdLogsHandler = defineHandler({
  param: z.object({ submission_id: z.string() }),
  response: z.object({
    logs: z.string().meta({ description: 'The logs of the job.' }).exactOptional(),
  }),
})

export const getApiJobsSubmissionIdLogsTailHandler = defineHandler({
  param: z.object({ submission_id: z.string() }),
})
