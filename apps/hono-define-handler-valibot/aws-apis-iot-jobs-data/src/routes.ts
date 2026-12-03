import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const ThingNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingName = v.InferOutput<typeof ThingNameSchema>

export const JobExecutionStatusSchema = v.picklist([
  'QUEUED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'TIMED_OUT',
  'REJECTED',
  'REMOVED',
  'CANCELED',
])

export type JobExecutionStatus = v.InferOutput<typeof JobExecutionStatusSchema>

export const DetailsValueSchema = v.pipe(
  v.string(),
  v.regex(/[^\p\{C\}]*\+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type DetailsValue = v.InferOutput<typeof DetailsValueSchema>

export const DetailsMapSchema = v.record(v.string(), DetailsValueSchema)

export type DetailsMap = v.InferOutput<typeof DetailsMapSchema>

export const QueuedAtSchema = v.pipe(v.number(), v.integer())

export type QueuedAt = v.InferOutput<typeof QueuedAtSchema>

export const StartedAtSchema = v.pipe(v.number(), v.integer())

export type StartedAt = v.InferOutput<typeof StartedAtSchema>

export const LastUpdatedAtSchema = v.pipe(v.number(), v.integer())

export type LastUpdatedAt = v.InferOutput<typeof LastUpdatedAtSchema>

export const ApproximateSecondsBeforeTimedOutSchema = v.pipe(v.number(), v.integer())

export type ApproximateSecondsBeforeTimedOut = v.InferOutput<
  typeof ApproximateSecondsBeforeTimedOutSchema
>

export const VersionNumberSchema = v.pipe(v.number(), v.integer())

export type VersionNumber = v.InferOutput<typeof VersionNumberSchema>

export const ExecutionNumberSchema = v.pipe(v.number(), v.integer())

export type ExecutionNumber = v.InferOutput<typeof ExecutionNumberSchema>

export const JobDocumentSchema = v.pipe(v.string(), v.maxCodePoints(32768))

export type JobDocument = v.InferOutput<typeof JobDocumentSchema>

export const JobExecutionSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier you assigned to this job when it was created.'),
        ),
      ]),
      thingName: v.intersect([
        ThingNameSchema,
        v.pipe(v.any(), v.description('The name of the thing that is executing the job.')),
      ]),
      status: v.intersect([
        JobExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
          ),
        ),
      ]),
      statusDetails: v.intersect([
        DetailsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of name/value pairs that describe the status of the job execution.',
          ),
        ),
      ]),
      queuedAt: v.intersect([
        QueuedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the job execution was enqueued.',
          ),
        ),
      ]),
      startedAt: v.intersect([
        StartedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the job execution was started.',
          ),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the job execution was last updated. ',
          ),
        ),
      ]),
      approximateSecondsBeforeTimedOut: v.intersect([
        ApproximateSecondsBeforeTimedOutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>.',
          ),
        ),
      ]),
      versionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
          ),
        ),
      ]),
      executionNumber: v.intersect([
        ExecutionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'A number that identifies a particular job execution on a particular device. It can be used later in commands that return or update job execution information.',
          ),
        ),
      ]),
      jobDocument: v.intersect([
        JobDocumentSchema,
        v.pipe(v.any(), v.description('The content of the job document.')),
      ]),
    }),
  ),
  v.description('Contains data about a job execution.'),
)

export type JobExecution = v.InferOutput<typeof JobExecutionSchema>

export const DescribeJobExecutionResponseSchema = v.partial(
  v.object({
    execution: v.intersect([
      JobExecutionSchema,
      v.pipe(v.any(), v.description('Contains data about a job execution.')),
    ]),
  }),
)

export type DescribeJobExecutionResponse = v.InferOutput<typeof DescribeJobExecutionResponseSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const CertificateValidationExceptionSchema = v.any()

export type CertificateValidationException = v.InferOutput<
  typeof CertificateValidationExceptionSchema
>

export const TerminalStateExceptionSchema = v.any()

export type TerminalStateException = v.InferOutput<typeof TerminalStateExceptionSchema>

export const JobExecutionSummarySchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier you assigned to this job when it was created.'),
        ),
      ]),
      queuedAt: v.intersect([
        QueuedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the job execution was enqueued.',
          ),
        ),
      ]),
      startedAt: v.intersect([
        StartedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the job execution started.',
          ),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the job execution was last updated.',
          ),
        ),
      ]),
      versionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the job execution. Job execution versions are incremented each time AWS IoT Jobs receives an update from a device.',
          ),
        ),
      ]),
      executionNumber: v.intersect([
        ExecutionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'A number that identifies a particular job execution on a particular device.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains a subset of information about a job execution.'),
)

export type JobExecutionSummary = v.InferOutput<typeof JobExecutionSummarySchema>

export const JobExecutionSummaryListSchema = v.array(JobExecutionSummarySchema)

export type JobExecutionSummaryList = v.InferOutput<typeof JobExecutionSummaryListSchema>

export const GetPendingJobExecutionsResponseSchema = v.partial(
  v.object({
    inProgressJobs: v.intersect([
      JobExecutionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('A list of JobExecutionSummary objects with status IN_PROGRESS.'),
      ),
    ]),
    queuedJobs: v.intersect([
      JobExecutionSummaryListSchema,
      v.pipe(v.any(), v.description('A list of JobExecutionSummary objects with status QUEUED.')),
    ]),
  }),
)

export type GetPendingJobExecutionsResponse = v.InferOutput<
  typeof GetPendingJobExecutionsResponseSchema
>

export const StartNextPendingJobExecutionResponseSchema = v.partial(
  v.object({
    execution: v.intersect([
      JobExecutionSchema,
      v.pipe(v.any(), v.description('A JobExecution object.')),
    ]),
  }),
)

export type StartNextPendingJobExecutionResponse = v.InferOutput<
  typeof StartNextPendingJobExecutionResponseSchema
>

export const JobExecutionStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        JobExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
          ),
        ),
      ]),
      statusDetails: v.intersect([
        DetailsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of name/value pairs that describe the status of the job execution.',
          ),
        ),
      ]),
      versionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains data about the state of a job execution.'),
)

export type JobExecutionState = v.InferOutput<typeof JobExecutionStateSchema>

export const UpdateJobExecutionResponseSchema = v.partial(
  v.object({
    executionState: v.intersect([
      JobExecutionStateSchema,
      v.pipe(v.any(), v.description('A JobExecutionState object.')),
    ]),
    jobDocument: v.intersect([
      JobDocumentSchema,
      v.pipe(v.any(), v.description('The contents of the Job Documents.')),
    ]),
  }),
)

export type UpdateJobExecutionResponse = v.InferOutput<typeof UpdateJobExecutionResponseSchema>

export const InvalidStateTransitionExceptionSchema = v.any()

export type InvalidStateTransitionException = v.InferOutput<
  typeof InvalidStateTransitionExceptionSchema
>

export const DescribeJobExecutionJobIdSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+|^\$next/))

export type DescribeJobExecutionJobId = v.InferOutput<typeof DescribeJobExecutionJobIdSchema>

export const IncludeJobDocumentSchema = v.boolean()

export type IncludeJobDocument = v.InferOutput<typeof IncludeJobDocumentSchema>

export const DescribeJobExecutionRequestSchema = v.partial(v.object({}))

export type DescribeJobExecutionRequest = v.InferOutput<typeof DescribeJobExecutionRequestSchema>

export const DetailsKeySchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DetailsKey = v.InferOutput<typeof DetailsKeySchema>

export const ExpectedVersionSchema = v.pipe(v.number(), v.integer())

export type ExpectedVersion = v.InferOutput<typeof ExpectedVersionSchema>

export const GetPendingJobExecutionsRequestSchema = v.partial(v.object({}))

export type GetPendingJobExecutionsRequest = v.InferOutput<
  typeof GetPendingJobExecutionsRequestSchema
>

export const IncludeExecutionStateSchema = v.boolean()

export type IncludeExecutionState = v.InferOutput<typeof IncludeExecutionStateSchema>

export const StepTimeoutInMinutesSchema = v.pipe(v.number(), v.integer())

export type StepTimeoutInMinutes = v.InferOutput<typeof StepTimeoutInMinutesSchema>

export const StartNextPendingJobExecutionRequestSchema = v.partial(
  v.object({
    statusDetails: v.intersect([
      DetailsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
        ),
      ),
    ]),
    stepTimeoutInMinutes: v.intersect([
      StepTimeoutInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
        ),
      ),
    ]),
  }),
)

export type StartNextPendingJobExecutionRequest = v.InferOutput<
  typeof StartNextPendingJobExecutionRequestSchema
>

export const UpdateJobExecutionRequestSchema = v.object({
  status: v.intersect([
    JobExecutionStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
      ),
    ),
  ]),
  statusDetails: v.optional(
    v.intersect([
      DetailsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
        ),
      ),
    ]),
  ),
  stepTimeoutInMinutes: v.optional(
    v.intersect([
      StepTimeoutInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
        ),
      ),
    ]),
  ),
  expectedVersion: v.optional(
    v.intersect([
      ExpectedVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
        ),
      ),
    ]),
  ),
  includeJobExecutionState: v.optional(
    v.intersect([
      IncludeExecutionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
        ),
      ),
    ]),
  ),
  includeJobDocument: v.optional(
    v.intersect([
      IncludeJobDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. When set to true, the response contains the job document. The default is false.',
        ),
      ),
    ]),
  ),
  executionNumber: v.optional(
    v.intersect([
      ExecutionNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. A number that identifies a particular job execution on a particular device.',
        ),
      ),
    ]),
  ),
})

export type UpdateJobExecutionRequest = v.InferOutput<typeof UpdateJobExecutionRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getThingsThingNameJobsJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+|^\$next/)),
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      includeJobDocument: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      executionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeJobExecutionResponseSchema,
})

export const postThingsThingNameJobsJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    status: v.pipe(
      v.picklist([
        'QUEUED',
        'IN_PROGRESS',
        'SUCCEEDED',
        'FAILED',
        'TIMED_OUT',
        'REJECTED',
        'REMOVED',
        'CANCELED',
      ]),
      v.description(
        'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
      ),
    ),
    statusDetails: v.optional(
      v.pipe(
        v.record(v.string(), DetailsValueSchema),
        v.description(
          ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
        ),
      ),
    ),
    stepTimeoutInMinutes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
        ),
      ),
    ),
    expectedVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
        ),
      ),
    ),
    includeJobExecutionState: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
        ),
      ),
    ),
    includeJobDocument: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. When set to true, the response contains the job document. The default is false.',
        ),
      ),
    ),
    executionNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Optional. A number that identifies a particular job execution on a particular device.',
        ),
      ),
    ),
  }),
  response: UpdateJobExecutionResponseSchema,
})

export const getThingsThingNameJobsHandler = defineHandler({
  param: v.object({
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetPendingJobExecutionsResponseSchema,
})

export const putThingsThingNameJobsNextHandler = defineHandler({
  param: v.object({
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      statusDetails: v.pipe(
        v.record(v.string(), DetailsValueSchema),
        v.description(
          'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
        ),
      ),
      stepTimeoutInMinutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
        ),
      ),
    }),
  ),
  response: StartNextPendingJobExecutionResponseSchema,
})
