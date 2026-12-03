import { t, type UnwrapSchema } from 'elysia'
import { DetailsValueSchema } from '../../components/schemas'

export const ThingsModel = {
  DescribeJobExecutionParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+|^\\$next' }),
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeJobExecutionQuery: t.Object({
    includeJobDocument: t.Optional(t.Boolean()),
    executionNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DescribeJobExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateJobExecutionParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateJobExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateJobExecutionBody: t.Object({
    status: t.UnionEnum(
      [
        'QUEUED',
        'IN_PROGRESS',
        'SUCCEEDED',
        'FAILED',
        'TIMED_OUT',
        'REJECTED',
        'REMOVED',
        'CANCELED',
      ],
      {
        description:
          'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
        default: undefined,
      },
    ),
    statusDetails: t.Optional(
      t.Record(t.String(), DetailsValueSchema, {
        description:
          ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
      }),
    ),
    stepTimeoutInMinutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
      }),
    ),
    expectedVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
      }),
    ),
    includeJobExecutionState: t.Optional(
      t.Boolean({
        description:
          'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
      }),
    ),
    includeJobDocument: t.Optional(
      t.Boolean({
        description:
          'Optional. When set to true, the response contains the job document. The default is false.',
      }),
    ),
    executionNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Optional. A number that identifies a particular job execution on a particular device.',
      }),
    ),
  }),
  GetPendingJobExecutionsParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  GetPendingJobExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartNextPendingJobExecutionParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  StartNextPendingJobExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartNextPendingJobExecutionBody: t.Object({
    statusDetails: t.Optional(
      t.Record(t.String(), DetailsValueSchema, {
        description:
          'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
      }),
    ),
    stepTimeoutInMinutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
      }),
    ),
  }),
} as const

export type ThingsModel = { [k in keyof typeof ThingsModel]: UnwrapSchema<(typeof ThingsModel)[k]> }
