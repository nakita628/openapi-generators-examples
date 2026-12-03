import { t } from 'elysia'

export const BadRequestResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const UnauthorizedResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const ForbiddenResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const NotFoundResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const UnprocessableEntityResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const RateLimitResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const InvalidTokenResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const RequestCancelledResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const InternalServerErrorResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const NotImplementedResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const ServiceUnavailableResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const GatewayTimeoutResponseSchema = t.Object({
  message: t.Optional(t.String()),
  id: t.Optional(t.String()),
})
