import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const _400BadRequestResponseSchema = ErrorSchema

export const _400MetricsBadRequestResponseSchema = ErrorSchema

export const _400TaskRunMetricsBadRequestResponseSchema = ErrorSchema

export const _401UnauthorizedResponseSchema = ErrorSchema

export const _402PaymentRequiredResponseSchema = ErrorSchema

export const _403ForbiddenResponseSchema = ErrorSchema

export const _404NotFoundResponseSchema = ErrorSchema

export const _406NotAcceptableResponseSchema = ErrorSchema

export const _409ConflictResponseSchema = ErrorSchema

export const _410GoneResponseSchema = ErrorSchema

export const _413RequestEntityTooLargeResponseSchema = ErrorSchema

export const _429RateLimitResponseSchema = ErrorSchema

export const _500InternalServerErrorResponseSchema = ErrorSchema

export const _503ServiceUnavailableResponseSchema = ErrorSchema

export const _400SandboxGroupBadRequestResponseSchema = ErrorSchema

export const _400SandboxBuildBadRequestResponseSchema = ErrorSchema

export const _400SandboxSnapshotBadRequestResponseSchema = ErrorSchema

export const _404SandboxBuildNotFoundResponseSchema = ErrorSchema

export const _409SandboxGroupSuspendedResponseSchema = ErrorSchema

export const _409SandboxConnectConflictResponseSchema = ErrorSchema

export const _429SandboxCredentialRateLimitOrConflictResponseSchema = ErrorSchema

export const Logs200ResponseResponseSchema = t.Object(
  {
    hasMore: t.Boolean({ description: 'True if there are more logs to fetch' }),
    nextStartTime: t.Date({
      example: '2021-07-15T07:20:05.777035-07:00',
      description: 'The start time to use in the next query to fetch the next set of logs',
    }),
    nextEndTime: t.Date({
      example: '2021-07-15T07:20:05.777035-07:00',
      description: 'The end time to use in the next query to fetch the next set of logs',
    }),
    logs: t.Array(t.Unknown()),
  },
  { description: 'A run of a cron job' },
)

export const LogsValues200ResponseResponseSchema = t.Array(t.String())
