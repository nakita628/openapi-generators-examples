import { t } from 'elysia'

export const JobTypeSchema = t.UnionEnum(['SUBMISSION', 'DRIVER'], {
  title: 'JobType',
  description: 'An enumeration for describing the different job types.',
  default: undefined,
})

export const DriverInfoSchema = t.Union([
  t.Object(
    {
      id: t.String({ title: 'Id', description: 'The id of the driver' }),
      node_ip_address: t.String({
        title: 'Node Ip Address',
        description: 'The ip address of the node the driver is running on',
      }),
      pid: t.String({
        title: 'Pid',
        description: 'The pid of the worker process the driver is using.',
      }),
    },
    {
      title: 'DriverInfo',
      description: 'A class for recording information about the driver related to the job.',
    },
  ),
  t.Null(),
])

export const JobStatusSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'STOPPED', 'SUCCEEDED', 'FAILED'],
  {
    title: 'JobStatus',
    description: 'An enumeration for describing the status of a job.',
    default: undefined,
  },
)

export const JobDetailsSchema = t.Object(
  {
    type: JobTypeSchema,
    entrypoint: t.String({
      title: 'Entrypoint',
      description: 'The entrypoint command for this job.',
    }),
    job_id: t.Optional(
      t.Union([
        t.String({
          title: 'Job Id',
          description:
            'The job id. An id that is created for every job that is launched in Ray. This id can be used to fetch data about jobs using Ray core APIs.',
        }),
        t.Null(),
      ]),
    ),
    submission_id: t.Optional(
      t.Union([
        t.String({
          title: 'Submission Id',
          description:
            'A submission id is an id created for every submission job. This id can be used to fetch data about jobs using the job submission APIs.',
        }),
        t.Null(),
      ]),
    ),
    driver_info: t.Optional(t.Union([DriverInfoSchema, t.Null()])),
    status: JobStatusSchema,
    message: t.Optional(
      t.Union([
        t.String({
          title: 'Message',
          description: 'A message describing the status in more detail.',
        }),
        t.Null(),
      ]),
    ),
    error_type: t.Optional(
      t.Union([
        t.String({ title: 'Error Type', description: 'Internal error, user script error' }),
        t.Null(),
      ]),
    ),
    start_time: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'Start Time',
          description: 'The time when the job was started. A Unix timestamp in ms.',
        }),
        t.Null(),
      ]),
    ),
    end_time: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'End Time',
          description: 'The time when the job moved into a terminal state. A Unix timestamp in ms.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          title: 'Metadata',
          description: 'Arbitrary user-provided metadata for the job.',
        }),
        t.Null(),
      ]),
    ),
    runtime_env: t.Optional(
      t.Union([
        t.Object({}, { title: 'Runtime Env', description: 'The runtime environment for the job.' }),
        t.Null(),
      ]),
    ),
    driver_agent_http_address: t.Optional(
      t.Union([
        t.String({ title: 'Driver Agent Http Address', description: 'Driver agent http address.' }),
        t.Null(),
      ]),
    ),
    driver_node_id: t.Optional(
      t.Union([t.String({ title: 'Driver Node Id', description: 'Driver node id.' }), t.Null()]),
    ),
  },
  { description: 'Job data with extra details about its driver and its submission.' },
)

export const JobSubmitRequestSchema = t.Object({
  entrypoint: t.String({ description: "Command to start execution, ex: 'python script.py'" }),
  submission_id: t.Optional(
    t.String({ description: 'Optional submission_id to specify for the job.' }),
  ),
  job_id: t.Optional(
    t.String({ description: 'Optional job_id to specify for the job.', deprecated: true }),
  ),
  runtime_env: t.Optional(t.Object({}, { description: 'The runtime environment for the job.' })),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Arbitrary user-provided metadata for the job.',
    }),
  ),
  entrypoint_num_cpus: t.Optional(
    t.Number({
      description:
        'Number of CPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    }),
  ),
  entrypoint_num_gpus: t.Optional(
    t.Number({
      description:
        'Number of GPUs to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    }),
  ),
  entrypoint_memory: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The quantity of memory to reserve for the execution of the entrypoint command, separately from any tasks or actors launched by it.',
    }),
  ),
  entrypoint_resources: t.Optional(
    t.Record(t.String(), t.Number(), {
      description:
        'The quantity of various custom resources to allocate for the execution of the entrypoint command, separately from any Ray tasks or actors that are created by it.',
    }),
  ),
})

export const JobSubmitResponseSchema = t.Object({
  job_id: t.Optional(t.String({ description: 'The ID of the submitted job.\n', deprecated: true })),
  submission_id: t.Optional(t.String({ description: 'The ID of the submitted job.\n' })),
})
