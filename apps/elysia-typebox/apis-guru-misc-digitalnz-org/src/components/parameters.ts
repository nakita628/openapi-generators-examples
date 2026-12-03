import { t } from 'elysia'

export const ApiKeyParamsSchema = t.String()

export const FieldsParamsSchema = t.String()

export const FormatParamsSchema = t.UnionEnum(['json', 'xml'], { default: undefined })
