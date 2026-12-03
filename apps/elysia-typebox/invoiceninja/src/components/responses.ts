import {
  AuthenticationErrorSchema,
  AuthorizationErrorSchema,
  ErrorSchema,
  InvalidInputErrorSchema,
  RateLimiterErrorSchema,
  ValidationErrorSchema,
} from './schemas'

export const _400ResponseSchema = InvalidInputErrorSchema

export const _401ResponseSchema = AuthenticationErrorSchema

export const _403ResponseSchema = AuthorizationErrorSchema

export const _422ResponseSchema = ValidationErrorSchema

export const _429ResponseSchema = RateLimiterErrorSchema

export const DefaultResponseSchema = ErrorSchema
