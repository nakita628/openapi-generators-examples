import { t } from 'elysia'

export const DateTimeSchema = t.Date()

const OffsetTransitionModule = t.Module({
  offsetTransition: t.Object({
    dateTime: t.Optional(t.Date()),
    offsetAfter: t.Optional(t.Ref('offset')),
    offsetBefore: t.Optional(t.Ref('offset')),
  }),
  rules: t.Object({ transitions: t.Optional(t.Array(t.Ref('offsetTransition'))) }),
  offset: t.Object({ id: t.Optional(t.String()), rules: t.Optional(t.Ref('rules')) }),
})

export const OffsetTransitionSchema = OffsetTransitionModule.Import('offsetTransition')

export const RulesSchema = OffsetTransitionModule.Import('rules')

export const OffsetSchema = OffsetTransitionModule.Import('offset')

export const ProductStockSchema = t.Recursive((Self) =>
  t.Object({ test_param: t.Optional(t.Array(t.Object({ stock: t.Optional(Self) }))) }),
)

export const SalesLineSchema = t.Object({ stock: t.Optional(ProductStockSchema) })
