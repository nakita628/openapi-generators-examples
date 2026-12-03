import { t } from 'elysia'
import { AuthErrorSchema, ErrorSchema, PositionLocateSchema } from './schemas'

export const Error400ResponseSchema = ErrorSchema

export const Error401ResponseSchema = AuthErrorSchema

export const Error403ResponseSchema = AuthErrorSchema

export const Error405ResponseSchema = ErrorSchema

export const Error413ResponseSchema = ErrorSchema

export const Error414ResponseSchema = ErrorSchema

export const Error415ResponseSchema = ErrorSchema

export const Error500ResponseSchema = ErrorSchema

export const Error503ResponseSchema = ErrorSchema

export const SuccessLocateResponseSchema = t.Object(
  { location: PositionLocateSchema },
  { description: 'Object wrapper for the response to a location request.' },
)
