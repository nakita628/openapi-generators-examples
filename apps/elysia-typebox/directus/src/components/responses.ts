import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const BadRequestErrorResponseSchema = t.Object({ errors: t.Optional(t.Array(ErrorSchema)) })

export const ForbiddenErrorResponseSchema = t.Object({ errors: t.Optional(t.Array(ErrorSchema)) })

export const NoContentResponseResponseSchema = t.Void()

export const NotFoundErrorResponseSchema = t.Object({ errors: t.Optional(t.Array(ErrorSchema)) })

export const RedirectResponseResponseSchema = t.Void()

export const TooManyRequestsErrorResponseSchema = t.Object({
  errors: t.Optional(t.Array(ErrorSchema)),
})

export const UnauthorizedErrorResponseSchema = t.Object({
  errors: t.Optional(t.Array(ErrorSchema)),
})
