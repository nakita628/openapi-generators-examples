import { t } from 'elysia'
import { ApiErrorSchema } from './schemas'

export const AcceptedResponseSchema = t.Void()

export const BadRequestResponseSchema = ApiErrorSchema

export const ConflictResponseSchema = ApiErrorSchema

export const ForbiddenResponseSchema = ApiErrorSchema

export const ForbiddenOrResourcePolicyViolationResponseSchema = ApiErrorSchema

export const GoneResponseSchema = ApiErrorSchema

export const InternalServerErrorResponseSchema = ApiErrorSchema

export const MethodNotAllowedResponseSchema = ApiErrorSchema

export const NotFoundResponseSchema = ApiErrorSchema

export const PaymentRequiredResponseSchema = ApiErrorSchema

export const ServiceUnavailableResponseSchema = ApiErrorSchema

export const TooManyRequestsResponseSchema = ApiErrorSchema

export const UnauthorizedResponseSchema = ApiErrorSchema
