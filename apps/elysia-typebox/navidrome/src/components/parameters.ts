import { t } from 'elysia'

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 2000, default: 100 })

export const SortParamsSchema = t.String({ maxLength: 512 })

export const SeedParamsSchema = t.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' })

export const IdsParamsSchema = t.Array(t.String({ maxLength: 64 }), { maxItems: 200 })

export const IncludeParamsSchema = t.Array(t.String({ maxLength: 64 }), { maxItems: 32 })
