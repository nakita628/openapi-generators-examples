import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const JobIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'JobId' })

export type JobId = typeof JobIdSchema.infer

export const ThingNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ThingName' })

export type ThingName = typeof ThingNameSchema.infer

export const JobExecutionStatusSchema = type(
  "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'REJECTED' | 'REMOVED' | 'CANCELED'",
).configure({ ref: 'JobExecutionStatus' })

export type JobExecutionStatus = typeof JobExecutionStatusSchema.infer

export const DetailsValueSchema = type('string')
  .and(/[^\p\{C\}]*\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'DetailsValue' })

export type DetailsValue = typeof DetailsValueSchema.infer

export const DetailsMapSchema = type({ '[string]': DetailsValueSchema }).configure({
  ref: 'DetailsMap',
})

export type DetailsMap = typeof DetailsMapSchema.infer

export const QueuedAtSchema = type('number.integer').configure({ ref: 'QueuedAt' })

export type QueuedAt = typeof QueuedAtSchema.infer

export const StartedAtSchema = type('number.integer').configure({ ref: 'StartedAt' })

export type StartedAt = typeof StartedAtSchema.infer

export const LastUpdatedAtSchema = type('number.integer').configure({ ref: 'LastUpdatedAt' })

export type LastUpdatedAt = typeof LastUpdatedAtSchema.infer

export const ApproximateSecondsBeforeTimedOutSchema = type('number.integer').configure({
  ref: 'ApproximateSecondsBeforeTimedOut',
})

export type ApproximateSecondsBeforeTimedOut = typeof ApproximateSecondsBeforeTimedOutSchema.infer

export const VersionNumberSchema = type('number.integer').configure({ ref: 'VersionNumber' })

export type VersionNumber = typeof VersionNumberSchema.infer

export const ExecutionNumberSchema = type('number.integer').configure({ ref: 'ExecutionNumber' })

export type ExecutionNumber = typeof ExecutionNumberSchema.infer

export const JobDocumentSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
  .configure({ ref: 'JobDocument' })

export type JobDocument = typeof JobDocumentSchema.infer

export const JobExecutionSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The name of the thing that is executing the job.'),
  ),
  'status?': type(JobExecutionStatusSchema).and(
    type('unknown').describe(
      'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
    ),
  ),
  'statusDetails?': type(DetailsMapSchema).and(
    type('unknown').describe(
      'A collection of name/value pairs that describe the status of the job execution.',
    ),
  ),
  'queuedAt?': type(QueuedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the job execution was enqueued.',
    ),
  ),
  'startedAt?': type(StartedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the job execution was started.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the job execution was last updated. ',
    ),
  ),
  'approximateSecondsBeforeTimedOut?': type(ApproximateSecondsBeforeTimedOutSchema).and(
    type('unknown').describe(
      'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>.',
    ),
  ),
  'versionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe(
      'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
    ),
  ),
  'executionNumber?': type(ExecutionNumberSchema).and(
    type('unknown').describe(
      'A number that identifies a particular job execution on a particular device. It can be used later in commands that return or update job execution information.',
    ),
  ),
  'jobDocument?': type(JobDocumentSchema).and(
    type('unknown').describe('The content of the job document.'),
  ),
})
  .describe('Contains data about a job execution.')
  .configure({ ref: 'JobExecution' })

export type JobExecution = typeof JobExecutionSchema.infer

export const DescribeJobExecutionResponseSchema = type({
  'execution?': type(JobExecutionSchema).and(
    type('unknown').describe('Contains data about a job execution.'),
  ),
}).configure({ ref: 'DescribeJobExecutionResponse' })

export type DescribeJobExecutionResponse = typeof DescribeJobExecutionResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const CertificateValidationExceptionSchema = type('unknown').configure({
  ref: 'CertificateValidationException',
})

export type CertificateValidationException = typeof CertificateValidationExceptionSchema.infer

export const TerminalStateExceptionSchema = type('unknown').configure({
  ref: 'TerminalStateException',
})

export type TerminalStateException = typeof TerminalStateExceptionSchema.infer

export const JobExecutionSummarySchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'queuedAt?': type(QueuedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the job execution was enqueued.',
    ),
  ),
  'startedAt?': type(StartedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the job execution started.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the job execution was last updated.',
    ),
  ),
  'versionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe(
      'The version of the job execution. Job execution versions are incremented each time AWS IoT Jobs receives an update from a device.',
    ),
  ),
  'executionNumber?': type(ExecutionNumberSchema).and(
    type('unknown').describe(
      'A number that identifies a particular job execution on a particular device.',
    ),
  ),
})
  .describe('Contains a subset of information about a job execution.')
  .configure({ ref: 'JobExecutionSummary' })

export type JobExecutionSummary = typeof JobExecutionSummarySchema.infer

export const JobExecutionSummaryListSchema = type(JobExecutionSummarySchema)
  .array()
  .configure({ ref: 'JobExecutionSummaryList' })

export type JobExecutionSummaryList = typeof JobExecutionSummaryListSchema.infer

export const GetPendingJobExecutionsResponseSchema = type({
  'inProgressJobs?': type(JobExecutionSummaryListSchema).and(
    type('unknown').describe('A list of JobExecutionSummary objects with status IN_PROGRESS.'),
  ),
  'queuedJobs?': type(JobExecutionSummaryListSchema).and(
    type('unknown').describe('A list of JobExecutionSummary objects with status QUEUED.'),
  ),
}).configure({ ref: 'GetPendingJobExecutionsResponse' })

export type GetPendingJobExecutionsResponse = typeof GetPendingJobExecutionsResponseSchema.infer

export const StartNextPendingJobExecutionResponseSchema = type({
  'execution?': type(JobExecutionSchema).and(type('unknown').describe('A JobExecution object.')),
}).configure({ ref: 'StartNextPendingJobExecutionResponse' })

export type StartNextPendingJobExecutionResponse =
  typeof StartNextPendingJobExecutionResponseSchema.infer

export const JobExecutionStateSchema = type({
  'status?': type(JobExecutionStatusSchema).and(
    type('unknown').describe(
      'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
    ),
  ),
  'statusDetails?': type(DetailsMapSchema).and(
    type('unknown').describe(
      'A collection of name/value pairs that describe the status of the job execution.',
    ),
  ),
  'versionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe(
      'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
    ),
  ),
})
  .describe('Contains data about the state of a job execution.')
  .configure({ ref: 'JobExecutionState' })

export type JobExecutionState = typeof JobExecutionStateSchema.infer

export const UpdateJobExecutionResponseSchema = type({
  'executionState?': type(JobExecutionStateSchema).and(
    type('unknown').describe('A JobExecutionState object.'),
  ),
  'jobDocument?': type(JobDocumentSchema).and(
    type('unknown').describe('The contents of the Job Documents.'),
  ),
}).configure({ ref: 'UpdateJobExecutionResponse' })

export type UpdateJobExecutionResponse = typeof UpdateJobExecutionResponseSchema.infer

export const InvalidStateTransitionExceptionSchema = type('unknown').configure({
  ref: 'InvalidStateTransitionException',
})

export type InvalidStateTransitionException = typeof InvalidStateTransitionExceptionSchema.infer

export const DescribeJobExecutionJobIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+|^\$next/)
  .configure({ ref: 'DescribeJobExecutionJobId' })

export type DescribeJobExecutionJobId = typeof DescribeJobExecutionJobIdSchema.infer

export const IncludeJobDocumentSchema = type('boolean').configure({ ref: 'IncludeJobDocument' })

export type IncludeJobDocument = typeof IncludeJobDocumentSchema.infer

export const DescribeJobExecutionRequestSchema = type({}).configure({
  ref: 'DescribeJobExecutionRequest',
})

export type DescribeJobExecutionRequest = typeof DescribeJobExecutionRequestSchema.infer

export const DetailsKeySchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DetailsKey' })

export type DetailsKey = typeof DetailsKeySchema.infer

export const ExpectedVersionSchema = type('number.integer').configure({ ref: 'ExpectedVersion' })

export type ExpectedVersion = typeof ExpectedVersionSchema.infer

export const GetPendingJobExecutionsRequestSchema = type({}).configure({
  ref: 'GetPendingJobExecutionsRequest',
})

export type GetPendingJobExecutionsRequest = typeof GetPendingJobExecutionsRequestSchema.infer

export const IncludeExecutionStateSchema = type('boolean').configure({
  ref: 'IncludeExecutionState',
})

export type IncludeExecutionState = typeof IncludeExecutionStateSchema.infer

export const StepTimeoutInMinutesSchema = type('number.integer').configure({
  ref: 'StepTimeoutInMinutes',
})

export type StepTimeoutInMinutes = typeof StepTimeoutInMinutesSchema.infer

export const StartNextPendingJobExecutionRequestSchema = type({
  'statusDetails?': type(DetailsMapSchema).and(
    type('unknown').describe(
      'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
    ),
  ),
  'stepTimeoutInMinutes?': type(StepTimeoutInMinutesSchema).and(
    type('unknown').describe(
      'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
    ),
  ),
}).configure({ ref: 'StartNextPendingJobExecutionRequest' })

export type StartNextPendingJobExecutionRequest =
  typeof StartNextPendingJobExecutionRequestSchema.infer

export const UpdateJobExecutionRequestSchema = type({
  status: type(JobExecutionStatusSchema).and(
    type('unknown').describe(
      'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
    ),
  ),
  'statusDetails?': type(DetailsMapSchema).and(
    type('unknown').describe(
      ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
    ),
  ),
  'stepTimeoutInMinutes?': type(StepTimeoutInMinutesSchema).and(
    type('unknown').describe(
      'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
    ),
  ),
  'expectedVersion?': type(ExpectedVersionSchema).and(
    type('unknown').describe(
      'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
    ),
  ),
  'includeJobExecutionState?': type(IncludeExecutionStateSchema).and(
    type('unknown').describe(
      'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
    ),
  ),
  'includeJobDocument?': type(IncludeJobDocumentSchema).and(
    type('unknown').describe(
      'Optional. When set to true, the response contains the job document. The default is false.',
    ),
  ),
  'executionNumber?': type(ExecutionNumberSchema).and(
    type('unknown').describe(
      'Optional. A number that identifies a particular job execution on a particular device.',
    ),
  ),
}).configure({ ref: 'UpdateJobExecutionRequest' })

export type UpdateJobExecutionRequest = typeof UpdateJobExecutionRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
