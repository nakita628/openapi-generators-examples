import { t } from 'elysia'

export const JobIdSchema = t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 })

export const ThingNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const JobExecutionStatusSchema = t.UnionEnum(
  ['QUEUED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'TIMED_OUT', 'REJECTED', 'REMOVED', 'CANCELED'],
  { default: undefined },
)

export const DetailsValueSchema = t.String({
  pattern: '[^\\p\\{C\\}]*\\+',
  minLength: 1,
  maxLength: 1024,
})

export const DetailsMapSchema = t.Record(t.String(), DetailsValueSchema)

export const QueuedAtSchema = t.Integer({ maximum: 9007199254740991 })

export const StartedAtSchema = t.Integer({ maximum: 9007199254740991 })

export const LastUpdatedAtSchema = t.Integer({ maximum: 9007199254740991 })

export const ApproximateSecondsBeforeTimedOutSchema = t.Integer({ maximum: 9007199254740991 })

export const VersionNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const ExecutionNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const JobDocumentSchema = t.String({ maxLength: 32768 })

export const JobExecutionSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JobExecutionStatusSchema, t.Unknown()])),
    statusDetails: t.Optional(t.Intersect([DetailsMapSchema, t.Unknown()])),
    queuedAt: t.Optional(t.Intersect([QueuedAtSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([StartedAtSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    approximateSecondsBeforeTimedOut: t.Optional(
      t.Intersect([ApproximateSecondsBeforeTimedOutSchema, t.Unknown()]),
    ),
    versionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    executionNumber: t.Optional(t.Intersect([ExecutionNumberSchema, t.Unknown()])),
    jobDocument: t.Optional(t.Intersect([JobDocumentSchema, t.Unknown()])),
  },
  { description: 'Contains data about a job execution.' },
)

export const DescribeJobExecutionResponseSchema = t.Object({
  execution: t.Optional(t.Intersect([JobExecutionSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const CertificateValidationExceptionSchema = t.Unknown()

export const TerminalStateExceptionSchema = t.Unknown()

export const JobExecutionSummarySchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    queuedAt: t.Optional(t.Intersect([QueuedAtSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([StartedAtSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    versionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    executionNumber: t.Optional(t.Intersect([ExecutionNumberSchema, t.Unknown()])),
  },
  { description: 'Contains a subset of information about a job execution.' },
)

export const JobExecutionSummaryListSchema = t.Array(JobExecutionSummarySchema)

export const GetPendingJobExecutionsResponseSchema = t.Object({
  inProgressJobs: t.Optional(t.Intersect([JobExecutionSummaryListSchema, t.Unknown()])),
  queuedJobs: t.Optional(t.Intersect([JobExecutionSummaryListSchema, t.Unknown()])),
})

export const StartNextPendingJobExecutionResponseSchema = t.Object({
  execution: t.Optional(t.Intersect([JobExecutionSchema, t.Unknown()])),
})

export const JobExecutionStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([JobExecutionStatusSchema, t.Unknown()])),
    statusDetails: t.Optional(t.Intersect([DetailsMapSchema, t.Unknown()])),
    versionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
  },
  { description: 'Contains data about the state of a job execution.' },
)

export const UpdateJobExecutionResponseSchema = t.Object({
  executionState: t.Optional(t.Intersect([JobExecutionStateSchema, t.Unknown()])),
  jobDocument: t.Optional(t.Intersect([JobDocumentSchema, t.Unknown()])),
})

export const InvalidStateTransitionExceptionSchema = t.Unknown()

export const DescribeJobExecutionJobIdSchema = t.String({ pattern: '[a-zA-Z0-9_-]+|^\\$next' })

export const IncludeJobDocumentSchema = t.Boolean()

export const DescribeJobExecutionRequestSchema = t.Object(
  {},
  { title: 'DescribeJobExecutionRequest' },
)

export const DetailsKeySchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const ExpectedVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const GetPendingJobExecutionsRequestSchema = t.Object(
  {},
  { title: 'GetPendingJobExecutionsRequest' },
)

export const IncludeExecutionStateSchema = t.Boolean()

export const StepTimeoutInMinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const StartNextPendingJobExecutionRequestSchema = t.Object(
  {
    statusDetails: t.Optional(t.Intersect([DetailsMapSchema, t.Unknown()])),
    stepTimeoutInMinutes: t.Optional(t.Intersect([StepTimeoutInMinutesSchema, t.Unknown()])),
  },
  { title: 'StartNextPendingJobExecutionRequest' },
)

export const UpdateJobExecutionRequestSchema = t.Object(
  {
    status: t.Intersect([JobExecutionStatusSchema, t.Unknown()]),
    statusDetails: t.Optional(t.Intersect([DetailsMapSchema, t.Unknown()])),
    stepTimeoutInMinutes: t.Optional(t.Intersect([StepTimeoutInMinutesSchema, t.Unknown()])),
    expectedVersion: t.Optional(t.Intersect([ExpectedVersionSchema, t.Unknown()])),
    includeJobExecutionState: t.Optional(t.Intersect([IncludeExecutionStateSchema, t.Unknown()])),
    includeJobDocument: t.Optional(t.Intersect([IncludeJobDocumentSchema, t.Unknown()])),
    executionNumber: t.Optional(t.Intersect([ExecutionNumberSchema, t.Unknown()])),
  },
  { title: 'UpdateJobExecutionRequest' },
)
