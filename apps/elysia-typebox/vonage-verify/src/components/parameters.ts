import { t } from 'elysia'
import { ApiKeySchema, ApiSecretSchema } from './schemas'

export const ApiKeyParamsSchema = ApiKeySchema

export const ApiSecretParamsSchema = ApiSecretSchema

export const FormatParamsSchema = t.UnionEnum(['json', 'xml'], { default: undefined })
