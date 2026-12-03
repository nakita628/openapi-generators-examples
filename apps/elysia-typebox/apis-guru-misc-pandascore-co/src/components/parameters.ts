import { t } from 'elysia'

export const PageParamsSchema = t.Union([
  t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
  t.Object(
    {
      number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
      size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    },
    { additionalProperties: false },
  ),
])

export const PerPageParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 50 })
