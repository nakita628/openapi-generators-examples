import { t } from 'elysia'

export const BadRequestResponseSchema = BadRequestResponseSchema

export const UnauthorizedResponseSchema = UnauthorizedResponseSchema

export const ForbiddenResponseSchema = ForbiddenResponseSchema

export const NotFoundResponseSchema = NotFoundResponseSchema

export const TooManyRequestsResponseSchema = t.Void()

export const GoneResponseSchema = t.Void()

export const InternalServerErrorResponseSchema = InternalServerErrorResponseSchema

export const ImATeapotResponseSchema = t.Void()
