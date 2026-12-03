import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const JobIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'JobId' })

export type JobId = z.infer<typeof JobIdSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ThingName' })

export type ThingName = z.infer<typeof ThingNameSchema>

export const JobExecutionStatusSchema = z
  .enum([
    'QUEUED',
    'IN_PROGRESS',
    'SUCCEEDED',
    'FAILED',
    'TIMED_OUT',
    'REJECTED',
    'REMOVED',
    'CANCELED',
  ])
  .meta({ ref: 'JobExecutionStatus' })

export type JobExecutionStatus = z.infer<typeof JobExecutionStatusSchema>

export const DetailsValueSchema = z
  .string()
  .regex(/[^\p\{C\}]*\+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'DetailsValue' })

export type DetailsValue = z.infer<typeof DetailsValueSchema>

export const DetailsMapSchema = z.record(z.string(), DetailsValueSchema).meta({ ref: 'DetailsMap' })

export type DetailsMap = z.infer<typeof DetailsMapSchema>

export const QueuedAtSchema = z.int().meta({ ref: 'QueuedAt' })

export type QueuedAt = z.infer<typeof QueuedAtSchema>

export const StartedAtSchema = z.int().meta({ ref: 'StartedAt' })

export type StartedAt = z.infer<typeof StartedAtSchema>

export const LastUpdatedAtSchema = z.int().meta({ ref: 'LastUpdatedAt' })

export type LastUpdatedAt = z.infer<typeof LastUpdatedAtSchema>

export const ApproximateSecondsBeforeTimedOutSchema = z
  .int()
  .meta({ ref: 'ApproximateSecondsBeforeTimedOut' })

export type ApproximateSecondsBeforeTimedOut = z.infer<
  typeof ApproximateSecondsBeforeTimedOutSchema
>

export const VersionNumberSchema = z.int().meta({ ref: 'VersionNumber' })

export type VersionNumber = z.infer<typeof VersionNumberSchema>

export const ExecutionNumberSchema = z.int().meta({ ref: 'ExecutionNumber' })

export type ExecutionNumber = z.infer<typeof ExecutionNumberSchema>

export const JobDocumentSchema = z.string().max(32768).meta({ ref: 'JobDocument' })

export type JobDocument = z.infer<typeof JobDocumentSchema>

export const JobExecutionSchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier you assigned to this job when it was created.',
          }),
      )
      .exactOptional(),
    thingName: z
      .intersection(
        ThingNameSchema,
        z.any().meta({ description: 'The name of the thing that is executing the job.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        JobExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
          }),
      )
      .exactOptional(),
    statusDetails: z
      .intersection(
        DetailsMapSchema,
        z
          .any()
          .meta({
            description:
              'A collection of name/value pairs that describe the status of the job execution.',
          }),
      )
      .exactOptional(),
    queuedAt: z
      .intersection(
        QueuedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the job execution was enqueued.',
          }),
      )
      .exactOptional(),
    startedAt: z
      .intersection(
        StartedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the job execution was started.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the job execution was last updated. ',
          }),
      )
      .exactOptional(),
    approximateSecondsBeforeTimedOut: z
      .intersection(
        ApproximateSecondsBeforeTimedOutSchema,
        z
          .any()
          .meta({
            description:
              'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>.',
          }),
      )
      .exactOptional(),
    versionNumber: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
          }),
      )
      .exactOptional(),
    executionNumber: z
      .intersection(
        ExecutionNumberSchema,
        z
          .any()
          .meta({
            description:
              'A number that identifies a particular job execution on a particular device. It can be used later in commands that return or update job execution information.',
          }),
      )
      .exactOptional(),
    jobDocument: z
      .intersection(
        JobDocumentSchema,
        z.any().meta({ description: 'The content of the job document.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains data about a job execution.' })
  .meta({ ref: 'JobExecution' })

export type JobExecution = z.infer<typeof JobExecutionSchema>

export const DescribeJobExecutionResponseSchema = z
  .object({
    execution: z
      .intersection(
        JobExecutionSchema,
        z.any().meta({ description: 'Contains data about a job execution.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobExecutionResponse' })

export type DescribeJobExecutionResponse = z.infer<typeof DescribeJobExecutionResponseSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const CertificateValidationExceptionSchema = z
  .any()
  .meta({ ref: 'CertificateValidationException' })

export type CertificateValidationException = z.infer<typeof CertificateValidationExceptionSchema>

export const TerminalStateExceptionSchema = z.any().meta({ ref: 'TerminalStateException' })

export type TerminalStateException = z.infer<typeof TerminalStateExceptionSchema>

export const JobExecutionSummarySchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier you assigned to this job when it was created.',
          }),
      )
      .exactOptional(),
    queuedAt: z
      .intersection(
        QueuedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the job execution was enqueued.',
          }),
      )
      .exactOptional(),
    startedAt: z
      .intersection(
        StartedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the job execution started.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the job execution was last updated.',
          }),
      )
      .exactOptional(),
    versionNumber: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              'The version of the job execution. Job execution versions are incremented each time AWS IoT Jobs receives an update from a device.',
          }),
      )
      .exactOptional(),
    executionNumber: z
      .intersection(
        ExecutionNumberSchema,
        z
          .any()
          .meta({
            description:
              'A number that identifies a particular job execution on a particular device.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a subset of information about a job execution.' })
  .meta({ ref: 'JobExecutionSummary' })

export type JobExecutionSummary = z.infer<typeof JobExecutionSummarySchema>

export const JobExecutionSummaryListSchema = z
  .array(JobExecutionSummarySchema)
  .meta({ ref: 'JobExecutionSummaryList' })

export type JobExecutionSummaryList = z.infer<typeof JobExecutionSummaryListSchema>

export const GetPendingJobExecutionsResponseSchema = z
  .object({
    inProgressJobs: z
      .intersection(
        JobExecutionSummaryListSchema,
        z
          .any()
          .meta({ description: 'A list of JobExecutionSummary objects with status IN_PROGRESS.' }),
      )
      .exactOptional(),
    queuedJobs: z
      .intersection(
        JobExecutionSummaryListSchema,
        z.any().meta({ description: 'A list of JobExecutionSummary objects with status QUEUED.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPendingJobExecutionsResponse' })

export type GetPendingJobExecutionsResponse = z.infer<typeof GetPendingJobExecutionsResponseSchema>

export const StartNextPendingJobExecutionResponseSchema = z
  .object({
    execution: z
      .intersection(JobExecutionSchema, z.any().meta({ description: 'A JobExecution object.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartNextPendingJobExecutionResponse' })

export type StartNextPendingJobExecutionResponse = z.infer<
  typeof StartNextPendingJobExecutionResponseSchema
>

export const JobExecutionStateSchema = z
  .object({
    status: z
      .intersection(
        JobExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
          }),
      )
      .exactOptional(),
    statusDetails: z
      .intersection(
        DetailsMapSchema,
        z
          .any()
          .meta({
            description:
              'A collection of name/value pairs that describe the status of the job execution.',
          }),
      )
      .exactOptional(),
    versionNumber: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains data about the state of a job execution.' })
  .meta({ ref: 'JobExecutionState' })

export type JobExecutionState = z.infer<typeof JobExecutionStateSchema>

export const UpdateJobExecutionResponseSchema = z
  .object({
    executionState: z
      .intersection(
        JobExecutionStateSchema,
        z.any().meta({ description: 'A JobExecutionState object.' }),
      )
      .exactOptional(),
    jobDocument: z
      .intersection(
        JobDocumentSchema,
        z.any().meta({ description: 'The contents of the Job Documents.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateJobExecutionResponse' })

export type UpdateJobExecutionResponse = z.infer<typeof UpdateJobExecutionResponseSchema>

export const InvalidStateTransitionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidStateTransitionException' })

export type InvalidStateTransitionException = z.infer<typeof InvalidStateTransitionExceptionSchema>

export const DescribeJobExecutionJobIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+|^\$next/)
  .meta({ ref: 'DescribeJobExecutionJobId' })

export type DescribeJobExecutionJobId = z.infer<typeof DescribeJobExecutionJobIdSchema>

export const IncludeJobDocumentSchema = z.boolean().meta({ ref: 'IncludeJobDocument' })

export type IncludeJobDocument = z.infer<typeof IncludeJobDocumentSchema>

export const DescribeJobExecutionRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeJobExecutionRequest' })

export type DescribeJobExecutionRequest = z.infer<typeof DescribeJobExecutionRequestSchema>

export const DetailsKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'DetailsKey' })

export type DetailsKey = z.infer<typeof DetailsKeySchema>

export const ExpectedVersionSchema = z.int().meta({ ref: 'ExpectedVersion' })

export type ExpectedVersion = z.infer<typeof ExpectedVersionSchema>

export const GetPendingJobExecutionsRequestSchema = z
  .object({})
  .meta({ ref: 'GetPendingJobExecutionsRequest' })

export type GetPendingJobExecutionsRequest = z.infer<typeof GetPendingJobExecutionsRequestSchema>

export const IncludeExecutionStateSchema = z.boolean().meta({ ref: 'IncludeExecutionState' })

export type IncludeExecutionState = z.infer<typeof IncludeExecutionStateSchema>

export const StepTimeoutInMinutesSchema = z.int().meta({ ref: 'StepTimeoutInMinutes' })

export type StepTimeoutInMinutes = z.infer<typeof StepTimeoutInMinutesSchema>

export const StartNextPendingJobExecutionRequestSchema = z
  .object({
    statusDetails: z
      .intersection(
        DetailsMapSchema,
        z
          .any()
          .meta({
            description:
              'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
          }),
      )
      .exactOptional(),
    stepTimeoutInMinutes: z
      .intersection(
        StepTimeoutInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartNextPendingJobExecutionRequest' })

export type StartNextPendingJobExecutionRequest = z.infer<
  typeof StartNextPendingJobExecutionRequestSchema
>

export const UpdateJobExecutionRequestSchema = z
  .object({
    status: z.intersection(
      JobExecutionStatusSchema,
      z
        .any()
        .meta({
          description:
            'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
        }),
    ),
    statusDetails: z
      .intersection(
        DetailsMapSchema,
        z
          .any()
          .meta({
            description:
              ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
          }),
      )
      .exactOptional(),
    stepTimeoutInMinutes: z
      .intersection(
        StepTimeoutInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
          }),
      )
      .exactOptional(),
    expectedVersion: z
      .intersection(
        ExpectedVersionSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
          }),
      )
      .exactOptional(),
    includeJobExecutionState: z
      .intersection(
        IncludeExecutionStateSchema,
        z
          .any()
          .meta({
            description:
              'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
          }),
      )
      .exactOptional(),
    includeJobDocument: z
      .intersection(
        IncludeJobDocumentSchema,
        z
          .any()
          .meta({
            description:
              'Optional. When set to true, the response contains the job document. The default is false.',
          }),
      )
      .exactOptional(),
    executionNumber: z
      .intersection(
        ExecutionNumberSchema,
        z
          .any()
          .meta({
            description:
              'Optional. A number that identifies a particular job execution on a particular device.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateJobExecutionRequest' })

export type UpdateJobExecutionRequest = z.infer<typeof UpdateJobExecutionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
