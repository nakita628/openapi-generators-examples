import { t } from 'elysia'
import { ChargeTypeSchema } from './schemas'

export const RequiredHeaderParamsSchema = t.String()

export const ChargeTypeParamsSchema = ChargeTypeSchema

export const IdempotencyKeyParamsSchema = t.String()
