import { Type, type Static } from 'typebox'

export const JobTypeSchema = Type.Union([Type.Literal('SUBMISSION'), Type.Literal('DRIVER')], {
  ref: 'JobType',
  description: 'An enumeration for describing the different job types.',
})

export type JobType = Static<typeof JobTypeSchema>

export const DriverInfoSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: 'The id of the driver' }),
      node_ip_address: Type.String({
        description: 'The ip address of the node the driver is running on',
      }),
      pid: Type.String({ description: 'The pid of the worker process the driver is using.' }),
    },
    {
      ref: 'DriverInfo',
      description: 'A class for recording information about the driver related to the job.',
    },
  ),
  Type.Null(),
])

export type DriverInfo = Static<typeof DriverInfoSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'JobStatus', description: 'An enumeration for describing the status of a job.' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobDetailsSchema = Type.Object(
  {
    type: JobTypeSchema,
    entrypoint: Type.String({ description: 'The entrypoint command for this job.' }),
    job_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The job id. An id that is created for every job that is launched in Ray. This id can be used to fetch data about jobs using Ray core APIs.',
        }),
        Type.Null(),
      ]),
    ),
    submission_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A submission id is an id created for every submission job. This id can be used to fetch data about jobs using the job submission APIs.',
        }),
        Type.Null(),
      ]),
    ),
    driver_info: Type.Optional(Type.Union([DriverInfoSchema, Type.Null()])),
    status: JobStatusSchema,
    message: Type.Optional(
      Type.Union([
        Type.String({ description: 'A message describing the status in more detail.' }),
        Type.Null(),
      ]),
    ),
    error_type: Type.Optional(
      Type.Union([Type.String({ description: 'Internal error, user script error' }), Type.Null()]),
    ),
    start_time: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The time when the job was started. A Unix timestamp in ms.' }),
        Type.Null(),
      ]),
    ),
    end_time: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The time when the job moved into a terminal state. A Unix timestamp in ms.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Arbitrary user-provided metadata for the job.',
        }),
        Type.Null(),
      ]),
    ),
    runtime_env: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The runtime environment for the job.' }),
        Type.Null(),
      ]),
    ),
    driver_agent_http_address: Type.Optional(
      Type.Union([Type.String({ description: 'Driver agent http address.' }), Type.Null()]),
    ),
    driver_node_id: Type.Optional(
      Type.Union([Type.String({ description: 'Driver node id.' }), Type.Null()]),
    ),
  },
  {
    ref: 'JobDetails',
    description: 'Job data with extra details about its driver and its submission.',
  },
)

export type JobDetails = Static<typeof JobDetailsSchema>

export const JobSubmitRequestSchema = Type.Object(
  {
    entrypoint: Type.String({ description: "Command to start execution, ex: 'python script.py'" }),
    submission_id: Type.Optional(
      Type.String({ description: 'Optional submission_id to specify for the job.' }),
    ),
    job_id: Type.Optional(
      Type.String({ description: 'Optional job_id to specify for the job.', deprecated: true }),
    ),
    runtime_env: Type.Optional(
      Type.Object({}, { description: 'The runtime environment for the job.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Arbitrary user-provided metadata for the job.',
      }),
    ),
    entrypoint_num_cpus: Type.Optional(
      Type.Number({
        description:
          'Number of CPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
      }),
    ),
    entrypoint_num_gpus: Type.Optional(
      Type.Number({
        description:
          'Number of GPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
      }),
    ),
    entrypoint_memory: Type.Optional(
      Type.Integer({
        description:
          'The quantity of memory to reserve for the execution of the entrypoint command, separately from any tasks or actors launched by it.',
      }),
    ),
    entrypoint_resources: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          'The quantity of various custom resources to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
      }),
    ),
  },
  { ref: 'JobSubmitRequest' },
)

export type JobSubmitRequest = Static<typeof JobSubmitRequestSchema>

export const JobSubmitResponseSchema = Type.Object(
  {
    job_id: Type.Optional(
      Type.String({ description: 'The ID of the submitted job.\n', deprecated: true }),
    ),
    submission_id: Type.Optional(Type.String({ description: 'The ID of the submitted job.\n' })),
  },
  { ref: 'JobSubmitResponse' },
)

export type JobSubmitResponse = Static<typeof JobSubmitResponseSchema>
