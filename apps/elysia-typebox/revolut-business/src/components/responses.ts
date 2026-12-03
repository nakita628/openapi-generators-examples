import { ErrorV2Schema, ErrorWithIdSchema, ResourceCreatedResponseSchema } from './schemas'

export const UnauthorizedResponseSchema = ErrorWithIdSchema

export const ForbiddenResponseSchema = ErrorWithIdSchema

export const TooManyRequestsResponseSchema = ErrorWithIdSchema

export const InternalServerErrorResponseSchema = ErrorWithIdSchema

export const ServiceUnavailableResponseSchema = ErrorWithIdSchema

export const AnalyticsBadRequestResponseSchema = ErrorV2Schema

export const ForbiddenAnalyticsResponseSchema = ErrorV2Schema

export const AnalyticsNotEnabledResponseSchema = ErrorV2Schema

export const AnalyticsRateLimitedResponseSchema = ErrorV2Schema

export const ResourceCreatedResponseResponseSchema = ResourceCreatedResponseSchema
