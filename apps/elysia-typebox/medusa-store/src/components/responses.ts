import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const DefaultErrorResponseSchema = ErrorSchema

export const InvalidStateErrorResponseSchema = ErrorSchema

export const InvalidRequestErrorResponseSchema = ErrorSchema

export const NotFoundErrorResponseSchema = ErrorSchema

export const _400ErrorResponseSchema = ErrorSchema

export const _500ErrorResponseSchema = ErrorSchema

export const UnauthorizedResponseSchema = t.Void()

export const IncorrectCredentialsResponseSchema = t.Void()
