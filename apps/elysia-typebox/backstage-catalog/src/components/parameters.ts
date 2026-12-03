import { t } from 'elysia'

export const KindParamsSchema = t.String()

export const NamespaceParamsSchema = t.String()

export const NameParamsSchema = t.String()

export const UidParamsSchema = t.String()

export const CursorParamsSchema = t.String({ minLength: 1 })

export const AfterParamsSchema = t.String({ minLength: 1 })

export const FieldsParamsSchema = t.Array(t.String())

export const FilterParamsSchema = t.Array(t.String())

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LimitParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const OrderFieldParamsSchema = t.Array(
  t.String({ description: 'A two-item tuple of [field, order].' }),
)

export const TotalItemsParamsSchema = t.UnionEnum(['include', 'exclude'], { default: undefined })
