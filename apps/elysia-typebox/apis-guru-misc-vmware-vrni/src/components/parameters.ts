import { t } from 'elysia'

export const CursorParamsSchema = t.String()

export const EndTimeParamsSchema = t.Number()

export const IdentifierParamsSchema = t.String()

export const SizeParamsSchema = t.Number({ default: 10 })

export const StartTimeParamsSchema = t.Number()

export const TimeParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })
