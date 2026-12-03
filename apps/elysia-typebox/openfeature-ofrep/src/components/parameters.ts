import { t } from 'elysia'

export const FlagConfigEtagParamsSchema = t.String()

export const FlagConfigLastModifiedParamsSchema = t.Union([
  t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  t.Date(),
])
