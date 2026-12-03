import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const DefaultResponseResponseSchema = ErrorSchema

export const _401ErrorResponseResponseSchema = ErrorSchema

export const _403ErrorResponseResponseSchema = ErrorSchema

export const _404ErrorResponseResponseSchema = ErrorSchema

export const _500ErrorResponseResponseSchema = ErrorSchema

export const _204ResponseResponseSchema = t.Void()
