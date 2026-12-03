import { t } from 'elysia'
import { BaseAPIResponseSchema, ErrorSchema } from './schemas'

export const _204ResponseSchema = t.Void()

export const _400ResponseSchema = BaseAPIResponseSchema

export const _401ResponseSchema = t.Void()

export const _403ResponseSchema = t.Void()

export const _404ResponseSchema = t.Void()

export const _500ResponseSchema = ErrorSchema

export const _501ResponseSchema = ErrorSchema

export const DefaultResponseSchema = BaseAPIResponseSchema

export const _204OptionsResponseSchema = t.Void()

export const _401BasicAuthResponseSchema = t.Void()
