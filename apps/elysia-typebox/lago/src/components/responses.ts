import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
} from './schemas'

export const UnauthorizedResponseSchema = ApiErrorUnauthorizedSchema

export const ForbiddenResponseSchema = ApiErrorForbiddenSchema

export const BadRequestResponseSchema = ApiErrorBadRequestSchema

export const UnprocessableEntityResponseSchema = ApiErrorUnprocessableEntitySchema

export const NotFoundResponseSchema = ApiErrorNotFoundSchema

export const NotAllowedResponseSchema = ApiErrorNotAllowedSchema
