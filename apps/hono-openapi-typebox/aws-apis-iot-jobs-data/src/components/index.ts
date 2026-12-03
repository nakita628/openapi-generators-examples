import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type JobId = Static<typeof JobIdSchema>

export const ThingNameSchema = Type.String({
  ref: 'ThingName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingName = Static<typeof ThingNameSchema>

export const JobExecutionStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('REJECTED'),
    Type.Literal('REMOVED'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'JobExecutionStatus' },
)

export type JobExecutionStatus = Static<typeof JobExecutionStatusSchema>

export const DetailsValueSchema = Type.String({
  ref: 'DetailsValue',
  pattern: '[^\\p\\{C\\}]*\\+',
  minLength: 1,
  maxLength: 1024,
})

export type DetailsValue = Static<typeof DetailsValueSchema>

export const DetailsMapSchema = Type.Record(Type.String(), DetailsValueSchema, {
  ref: 'DetailsMap',
})

export type DetailsMap = Static<typeof DetailsMapSchema>

export const QueuedAtSchema = Type.Integer({ ref: 'QueuedAt' })

export type QueuedAt = Static<typeof QueuedAtSchema>

export const StartedAtSchema = Type.Integer({ ref: 'StartedAt' })

export type StartedAt = Static<typeof StartedAtSchema>

export const LastUpdatedAtSchema = Type.Integer({ ref: 'LastUpdatedAt' })

export type LastUpdatedAt = Static<typeof LastUpdatedAtSchema>

export const ApproximateSecondsBeforeTimedOutSchema = Type.Integer({
  ref: 'ApproximateSecondsBeforeTimedOut',
})

export type ApproximateSecondsBeforeTimedOut = Static<typeof ApproximateSecondsBeforeTimedOutSchema>

export const VersionNumberSchema = Type.Integer({ ref: 'VersionNumber' })

export type VersionNumber = Static<typeof VersionNumberSchema>

export const ExecutionNumberSchema = Type.Integer({ ref: 'ExecutionNumber' })

export type ExecutionNumber = Static<typeof ExecutionNumberSchema>

export const JobDocumentSchema = Type.String({ ref: 'JobDocument', maxLength: 32768 })

export type JobDocument = Static<typeof JobDocumentSchema>

export const JobExecutionSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({ description: 'The name of the thing that is executing the job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        JobExecutionStatusSchema,
        Type.Any({
          description:
            'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
        }),
      ]),
    ),
    statusDetails: Type.Optional(
      Type.Intersect([
        DetailsMapSchema,
        Type.Any({
          description:
            'A collection of name/value pairs that describe the status of the job execution.',
        }),
      ]),
    ),
    queuedAt: Type.Optional(
      Type.Intersect([
        QueuedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the job execution was enqueued.',
        }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        StartedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the job execution was started.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the job execution was last updated. ',
        }),
      ]),
    ),
    approximateSecondsBeforeTimedOut: Type.Optional(
      Type.Intersect([
        ApproximateSecondsBeforeTimedOutSchema,
        Type.Any({
          description:
            'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>.',
        }),
      ]),
    ),
    versionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
        }),
      ]),
    ),
    executionNumber: Type.Optional(
      Type.Intersect([
        ExecutionNumberSchema,
        Type.Any({
          description:
            'A number that identifies a particular job execution on a particular device. It can be used later in commands that return or update job execution information.',
        }),
      ]),
    ),
    jobDocument: Type.Optional(
      Type.Intersect([
        JobDocumentSchema,
        Type.Any({ description: 'The content of the job document.' }),
      ]),
    ),
  },
  { ref: 'JobExecution', description: 'Contains data about a job execution.' },
)

export type JobExecution = Static<typeof JobExecutionSchema>

export const DescribeJobExecutionResponseSchema = Type.Object(
  {
    execution: Type.Optional(
      Type.Intersect([
        JobExecutionSchema,
        Type.Any({ description: 'Contains data about a job execution.' }),
      ]),
    ),
  },
  { ref: 'DescribeJobExecutionResponse' },
)

export type DescribeJobExecutionResponse = Static<typeof DescribeJobExecutionResponseSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const CertificateValidationExceptionSchema = Type.Any({
  ref: 'CertificateValidationException',
})

export type CertificateValidationException = Static<typeof CertificateValidationExceptionSchema>

export const TerminalStateExceptionSchema = Type.Any({ ref: 'TerminalStateException' })

export type TerminalStateException = Static<typeof TerminalStateExceptionSchema>

export const JobExecutionSummarySchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
      ]),
    ),
    queuedAt: Type.Optional(
      Type.Intersect([
        QueuedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the job execution was enqueued.',
        }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        StartedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the job execution started.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the job execution was last updated.',
        }),
      ]),
    ),
    versionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            'The version of the job execution. Job execution versions are incremented each time AWS IoT Jobs receives an update from a device.',
        }),
      ]),
    ),
    executionNumber: Type.Optional(
      Type.Intersect([
        ExecutionNumberSchema,
        Type.Any({
          description:
            'A number that identifies a particular job execution on a particular device.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobExecutionSummary',
    description: 'Contains a subset of information about a job execution.',
  },
)

export type JobExecutionSummary = Static<typeof JobExecutionSummarySchema>

export const JobExecutionSummaryListSchema = Type.Array(JobExecutionSummarySchema, {
  ref: 'JobExecutionSummaryList',
})

export type JobExecutionSummaryList = Static<typeof JobExecutionSummaryListSchema>

export const GetPendingJobExecutionsResponseSchema = Type.Object(
  {
    inProgressJobs: Type.Optional(
      Type.Intersect([
        JobExecutionSummaryListSchema,
        Type.Any({ description: 'A list of JobExecutionSummary objects with status IN_PROGRESS.' }),
      ]),
    ),
    queuedJobs: Type.Optional(
      Type.Intersect([
        JobExecutionSummaryListSchema,
        Type.Any({ description: 'A list of JobExecutionSummary objects with status QUEUED.' }),
      ]),
    ),
  },
  { ref: 'GetPendingJobExecutionsResponse' },
)

export type GetPendingJobExecutionsResponse = Static<typeof GetPendingJobExecutionsResponseSchema>

export const StartNextPendingJobExecutionResponseSchema = Type.Object(
  {
    execution: Type.Optional(
      Type.Intersect([JobExecutionSchema, Type.Any({ description: 'A JobExecution object.' })]),
    ),
  },
  { ref: 'StartNextPendingJobExecutionResponse' },
)

export type StartNextPendingJobExecutionResponse = Static<
  typeof StartNextPendingJobExecutionResponseSchema
>

export const JobExecutionStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        JobExecutionStatusSchema,
        Type.Any({
          description:
            'The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS", "CANCELED", "REJECTED", or "REMOVED".',
        }),
      ]),
    ),
    statusDetails: Type.Optional(
      Type.Intersect([
        DetailsMapSchema,
        Type.Any({
          description:
            'A collection of name/value pairs that describe the status of the job execution.',
        }),
      ]),
    ),
    versionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
        }),
      ]),
    ),
  },
  { ref: 'JobExecutionState', description: 'Contains data about the state of a job execution.' },
)

export type JobExecutionState = Static<typeof JobExecutionStateSchema>

export const UpdateJobExecutionResponseSchema = Type.Object(
  {
    executionState: Type.Optional(
      Type.Intersect([
        JobExecutionStateSchema,
        Type.Any({ description: 'A JobExecutionState object.' }),
      ]),
    ),
    jobDocument: Type.Optional(
      Type.Intersect([
        JobDocumentSchema,
        Type.Any({ description: 'The contents of the Job Documents.' }),
      ]),
    ),
  },
  { ref: 'UpdateJobExecutionResponse' },
)

export type UpdateJobExecutionResponse = Static<typeof UpdateJobExecutionResponseSchema>

export const InvalidStateTransitionExceptionSchema = Type.Any({
  ref: 'InvalidStateTransitionException',
})

export type InvalidStateTransitionException = Static<typeof InvalidStateTransitionExceptionSchema>

export const DescribeJobExecutionJobIdSchema = Type.String({
  ref: 'DescribeJobExecutionJobId',
  pattern: '[a-zA-Z0-9_-]+|^\\$next',
})

export type DescribeJobExecutionJobId = Static<typeof DescribeJobExecutionJobIdSchema>

export const IncludeJobDocumentSchema = Type.Boolean({ ref: 'IncludeJobDocument' })

export type IncludeJobDocument = Static<typeof IncludeJobDocumentSchema>

export const DescribeJobExecutionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeJobExecutionRequest' },
)

export type DescribeJobExecutionRequest = Static<typeof DescribeJobExecutionRequestSchema>

export const DetailsKeySchema = Type.String({
  ref: 'DetailsKey',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type DetailsKey = Static<typeof DetailsKeySchema>

export const ExpectedVersionSchema = Type.Integer({ ref: 'ExpectedVersion' })

export type ExpectedVersion = Static<typeof ExpectedVersionSchema>

export const GetPendingJobExecutionsRequestSchema = Type.Object(
  {},
  { ref: 'GetPendingJobExecutionsRequest' },
)

export type GetPendingJobExecutionsRequest = Static<typeof GetPendingJobExecutionsRequestSchema>

export const IncludeExecutionStateSchema = Type.Boolean({ ref: 'IncludeExecutionState' })

export type IncludeExecutionState = Static<typeof IncludeExecutionStateSchema>

export const StepTimeoutInMinutesSchema = Type.Integer({ ref: 'StepTimeoutInMinutes' })

export type StepTimeoutInMinutes = Static<typeof StepTimeoutInMinutesSchema>

export const StartNextPendingJobExecutionRequestSchema = Type.Object(
  {
    statusDetails: Type.Optional(
      Type.Intersect([
        DetailsMapSchema,
        Type.Any({
          description:
            'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
        }),
      ]),
    ),
    stepTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        StepTimeoutInMinutesSchema,
        Type.Any({
          description:
            'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
        }),
      ]),
    ),
  },
  { ref: 'StartNextPendingJobExecutionRequest' },
)

export type StartNextPendingJobExecutionRequest = Static<
  typeof StartNextPendingJobExecutionRequestSchema
>

export const UpdateJobExecutionRequestSchema = Type.Object(
  {
    status: Type.Intersect([
      JobExecutionStatusSchema,
      Type.Any({
        description:
          'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
      }),
    ]),
    statusDetails: Type.Optional(
      Type.Intersect([
        DetailsMapSchema,
        Type.Any({
          description:
            ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
        }),
      ]),
    ),
    stepTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        StepTimeoutInMinutesSchema,
        Type.Any({
          description:
            'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
        }),
      ]),
    ),
    expectedVersion: Type.Optional(
      Type.Intersect([
        ExpectedVersionSchema,
        Type.Any({
          description:
            'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
        }),
      ]),
    ),
    includeJobExecutionState: Type.Optional(
      Type.Intersect([
        IncludeExecutionStateSchema,
        Type.Any({
          description:
            'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
        }),
      ]),
    ),
    includeJobDocument: Type.Optional(
      Type.Intersect([
        IncludeJobDocumentSchema,
        Type.Any({
          description:
            'Optional. When set to true, the response contains the job document. The default is false.',
        }),
      ]),
    ),
    executionNumber: Type.Optional(
      Type.Intersect([
        ExecutionNumberSchema,
        Type.Any({
          description:
            'Optional. A number that identifies a particular job execution on a particular device.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateJobExecutionRequest' },
)

export type UpdateJobExecutionRequest = Static<typeof UpdateJobExecutionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
