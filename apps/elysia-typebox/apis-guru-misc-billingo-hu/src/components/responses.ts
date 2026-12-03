import { ClientErrorResponseSchema, ValidationErrorResponseSchema } from './schemas'

export const BadRequestResponseSchema = ClientErrorResponseSchema

export const ForbiddenResponseSchema = ClientErrorResponseSchema

export const NotFoundResponseSchema = ClientErrorResponseSchema

export const ServerErrorResponseSchema = ServerErrorResponseSchema

export const UnauthorizedResponseSchema = ClientErrorResponseSchema

export const UnprocessableEntityResponseSchema = ValidationErrorResponseSchema
