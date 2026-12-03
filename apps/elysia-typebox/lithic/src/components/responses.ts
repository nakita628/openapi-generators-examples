import { t } from 'elysia'
import {
  AuthRuleSchema,
  CaseActivitySchema,
  Error2Schema,
  ErrorSchema,
  FileSchema,
  MonitoringCaseSchema,
  QueueSchema,
} from './schemas'

export const UnauthorizedResponseSchema = ErrorSchema

export const TooManyRequestsResponseSchema = ErrorSchema

export const BadRequestResponseSchema = ErrorSchema

export const NotFoundResponseSchema = ErrorSchema

export const UnprocessableEntityResponseSchema = ErrorSchema

export const ConflictResponseSchema = ErrorSchema

export const ForbiddenResponseSchema = ErrorSchema

export const ResponsesBadRequestResponseSchema = Error2Schema

export const ResponsesNotFoundResponseSchema = Error2Schema

export const AuthRuleResponseSchema = AuthRuleSchema

export const ComponentsResponsesBadRequestResponseSchema = t.Object({
  error: t.Optional(t.String()),
})

export const ResponsesForbiddenResponseSchema = t.Object({ error: t.Optional(t.String()) })

export const ComponentsResponsesNotFoundResponseSchema = t.Object({ error: t.Optional(t.String()) })

export const SimulateAuthorizationFailureResponseSchema = t.Intersect([
  ErrorSchema,
  t.Object({
    token: t.Optional(
      t.String({
        format: 'uuid',
        example: 'b68ba424-ab69-4cbc-a946-30d90181b621',
        description: 'A unique token to reference this transaction.',
      }),
    ),
  }),
])

export const CaseResponseSchema = MonitoringCaseSchema

export const CaseActivityEntryResponseSchema = CaseActivitySchema

export const CaseFileResponseSchema = FileSchema

export const QueueResponseSchema = QueueSchema
