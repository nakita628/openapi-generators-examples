import { t } from 'elysia'
import { MarketSchema } from './schemas'

export const LegacyIdempotencyKeyParamsSchema = t.String({ maxLength: 128 })

export const PageTokenParamsSchema = t.String({
  example: 'eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg',
})

export const EndParamsSchema = t.Date()

export const LegacyDateTypeParamsSchema = t.UnionEnum(['TRADING', 'SETTLEMENT'], {
  default: undefined,
})

export const LegacyEndParamsSchema = t.Date()

export const LegacyStartParamsSchema = t.Date()

export const MarketParamsSchema = MarketSchema

export const MarketsParamsSchema = t.String()

export const StartParamsSchema = t.Date()

export const TimeParamsSchema = t.Date()

export const TimezoneParamsSchema = t.Literal('UTC')
