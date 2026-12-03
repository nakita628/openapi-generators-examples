import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const JobTypeSchema = type("'SUBMISSION' | 'DRIVER'")
  .describe('An enumeration for describing the different job types.')
  .configure({ ref: 'JobType' })

export type JobType = typeof JobTypeSchema.infer

export const DriverInfoSchema = type(
  type({
    id: type('string').describe('The id of the driver'),
    node_ip_address: type('string').describe('The ip address of the node the driver is running on'),
    pid: type('string').describe('The pid of the worker process the driver is using.'),
  }),
)
  .or('null')
  .describe('A class for recording information about the driver related to the job.')
  .configure({ ref: 'DriverInfo' })

export type DriverInfo = typeof DriverInfoSchema.infer

export const JobStatusSchema = type("'PENDING' | 'RUNNING' | 'STOPPED' | 'SUCCEEDED' | 'FAILED'")
  .describe('An enumeration for describing the status of a job.')
  .configure({ ref: 'JobStatus' })

export type JobStatus = typeof JobStatusSchema.infer

export const JobDetailsSchema = type({
  type: JobTypeSchema.describe('The type of job.'),
  entrypoint: type('string').describe('The entrypoint command for this job.'),
  'job_id?': type('string | null').describe(
    'The job id. An id that is created for every job that is launched in Ray. This id can be used to fetch data about jobs using Ray core APIs.',
  ),
  'submission_id?': type('string | null').describe(
    'A submission id is an id created for every submission job. This id can be used to fetch data about jobs using the job submission APIs.',
  ),
  'driver_info?': type(DriverInfoSchema)
    .or('null')
    .describe(
      'The driver related to this job. For submission jobs, it is the last driver launched by that job submission, or None if there is no driver.',
    ),
  status: JobStatusSchema.describe('The status of the job.'),
  'message?': type('string | null').describe('A message describing the status in more detail.'),
  'error_type?': type('string | null').describe('Internal error, user script error'),
  'start_time?': type('number.integer | null').describe(
    'The time when the job was started. A Unix timestamp in ms.',
  ),
  'end_time?': type('number.integer | null').describe(
    'The time when the job moved into a terminal state. A Unix timestamp in ms.',
  ),
  'metadata?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Arbitrary user-provided metadata for the job.'),
  'runtime_env?': type(type({})).or('null').describe('The runtime environment for the job.'),
  'driver_agent_http_address?': type('string | null').describe('Driver agent http address.'),
  'driver_node_id?': type('string | null').describe('Driver node id.'),
})
  .describe('Job data with extra details about its driver and its submission.')
  .configure({ ref: 'JobDetails' })

export type JobDetails = typeof JobDetailsSchema.infer

export const JobSubmitRequestSchema = type({
  entrypoint: type('string').describe("Command to start execution, ex: 'python script.py'"),
  'submission_id?': type('string').describe('Optional submission_id to specify for the job.'),
  'job_id?': type('string').describe('Optional job_id to specify for the job.'),
  'runtime_env?': type({}).describe('The runtime environment for the job.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Arbitrary user-provided metadata for the job.',
  ),
  'entrypoint_num_cpus?': type('number').describe(
    'Number of CPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
  ),
  'entrypoint_num_gpus?': type('number').describe(
    'Number of GPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
  ),
  'entrypoint_memory?': type('number.integer').describe(
    'The quantity of memory to reserve for the execution of the entrypoint command, separately from any tasks or actors launched by it.',
  ),
  'entrypoint_resources?': type({ '[string]': 'number' }).describe(
    'The quantity of various custom resources to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
  ),
}).configure({ ref: 'JobSubmitRequest' })

export type JobSubmitRequest = typeof JobSubmitRequestSchema.infer

export const JobSubmitResponseSchema = type({
  'job_id?': type('string').describe('The ID of the submitted job.\n'),
  'submission_id?': type('string').describe('The ID of the submitted job.\n'),
}).configure({ ref: 'JobSubmitResponse' })

export type JobSubmitResponse = typeof JobSubmitResponseSchema.infer
