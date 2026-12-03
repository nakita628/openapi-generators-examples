import { t } from 'elysia'
import { CSVResponseSchema, ErrorOnlyResponseSchema, ErrorResponseSchema } from './schemas'

export const BadRequestResponseSchema = ErrorResponseSchema

export const CSVResultResponseSchema = CSVResponseSchema

export const ForbiddenResponseSchema = ErrorResponseSchema

export const IServerAccountBadRequestResponseSchema = t.Void()

export const InternalErrorResponseSchema = ErrorResponseSchema

export const InternalServerErrorResponseSchema = ErrorOnlyResponseSchema

export const NoContentResponseSchema = t.Void()

export const ServiceUnavailableResponseSchema = t.Void()

export const UnauthorizedResponseSchema = ErrorResponseSchema
