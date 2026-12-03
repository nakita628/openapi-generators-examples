import { t } from 'elysia'

export const BadRequestResponseSchema = t.Object({
  error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
})

export const ForbiddenResponseSchema = t.Object({ error: t.String({ example: 'Forbidden' }) })

export const InternalServerErrorResponseSchema = t.Object({
  error: t.String({ example: 'internal server error' }),
})

export const UnauthenticatedResponseSchema = t.Object({
  error: t.String({ example: 'unauthenticated' }),
})

export const UnauthorizedResponseSchema = t.Object({ error: t.String({ example: 'Unauthorized' }) })

export const UnexpectedServerErrorResponseSchema = t.Object({
  error: t.String({ example: 'unexpected server error' }),
})

export const _401InvalidTokenResponseSchema = t.Object(
  { message: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const _404EntityNotFoundResponseSchema = t.Object(
  { message: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const _429RateLimitExceededResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
  { additionalProperties: false },
)

export const _500InternalServerErrorResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'Internal server error.' })) },
  { additionalProperties: false },
)

export const _400InvalidContextIdResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'context_id is invalid.' })) },
  { additionalProperties: false },
)

export const _400InvalidRestrictionIdResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'restriction_id is invalid.' })) },
  { additionalProperties: false },
)

export const _400UnexpectedRequestBodyResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
  { additionalProperties: false },
)

export const _400ImproperPayloadResponseSchema = t.Object(
  { message: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const _403PermissionDeniedResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'Permission denied.' })) },
  { additionalProperties: false },
)

export const _405CannotCreateStandaloneProjectResponseSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        default:
          'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const _404ProjectNotFoundResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'Project not found.' })) },
  { additionalProperties: false },
)

export const _409GroupConflictResponseSchema = t.Object(
  { message: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const _400InvalidJobIdResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'job_id is invalid.' })) },
  { additionalProperties: false },
)

export const _400InvalidOrbIdResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'orb_id is invalid.' })) },
  { additionalProperties: false },
)

export const _409EntityConflictResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'Conflict creating entity.' })) },
  { additionalProperties: false },
)

export const _400InvalidWorkflowIdResponseSchema = t.Object(
  { message: t.Optional(t.String({ default: 'Workflow ID provided is invalid.' })) },
  { additionalProperties: false },
)
