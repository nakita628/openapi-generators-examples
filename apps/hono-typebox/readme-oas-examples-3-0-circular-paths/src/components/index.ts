import { Type, type Static } from 'typebox'

export const DateTimeSchema = Type.String({ format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const OffsetSchema = Type.Cyclic(
  {
    OffsetTransitionSchema: Type.Object({
      dateTime: Type.Optional(Type.String({ format: 'date-time' })),
      offsetAfter: Type.Optional(Type.Ref('OffsetSchema')),
      offsetBefore: Type.Optional(Type.Ref('OffsetSchema')),
    }),
    RulesSchema: Type.Object({
      transitions: Type.Optional(Type.Array(Type.Ref('OffsetTransitionSchema'))),
    }),
    OffsetSchema: Type.Object({
      id: Type.Optional(Type.String()),
      rules: Type.Optional(Type.Ref('RulesSchema')),
    }),
  },
  'OffsetSchema',
)

export type Offset = Static<typeof OffsetSchema>

export const RulesSchema = Type.Cyclic(
  {
    OffsetTransitionSchema: Type.Object({
      dateTime: Type.Optional(Type.String({ format: 'date-time' })),
      offsetAfter: Type.Optional(Type.Ref('OffsetSchema')),
      offsetBefore: Type.Optional(Type.Ref('OffsetSchema')),
    }),
    OffsetSchema: Type.Object({
      id: Type.Optional(Type.String()),
      rules: Type.Optional(Type.Ref('RulesSchema')),
    }),
    RulesSchema: Type.Object({
      transitions: Type.Optional(Type.Array(Type.Ref('OffsetTransitionSchema'))),
    }),
  },
  'RulesSchema',
)

export type Rules = Static<typeof RulesSchema>

export const OffsetTransitionSchema = Type.Cyclic(
  {
    RulesSchema: Type.Object({
      transitions: Type.Optional(Type.Array(Type.Ref('OffsetTransitionSchema'))),
    }),
    OffsetSchema: Type.Object({
      id: Type.Optional(Type.String()),
      rules: Type.Optional(Type.Ref('RulesSchema')),
    }),
    OffsetTransitionSchema: Type.Object({
      dateTime: Type.Optional(Type.String({ format: 'date-time' })),
      offsetAfter: Type.Optional(Type.Ref('OffsetSchema')),
      offsetBefore: Type.Optional(Type.Ref('OffsetSchema')),
    }),
  },
  'OffsetTransitionSchema',
)

export type OffsetTransition = Static<typeof OffsetTransitionSchema>

export const SalesLineSchema = Type.Cyclic(
  {
    ProductStockSchema: Type.Object({
      test_param: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
    }),
    SalesLineSchema: Type.Object({ stock: Type.Optional(Type.Ref('ProductStockSchema')) }),
  },
  'SalesLineSchema',
)

export type SalesLine = Static<typeof SalesLineSchema>

export const ProductStockSchema = Type.Cyclic(
  {
    SalesLineSchema: Type.Object({ stock: Type.Optional(Type.Ref('ProductStockSchema')) }),
    ProductStockSchema: Type.Object({
      test_param: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
    }),
  },
  'ProductStockSchema',
)

export type ProductStock = Static<typeof ProductStockSchema>
