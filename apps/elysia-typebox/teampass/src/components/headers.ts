import { t } from 'elysia'

export const XTotalCountHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const IdempotencyReplayedHeaderSchema = t.Literal('true')
