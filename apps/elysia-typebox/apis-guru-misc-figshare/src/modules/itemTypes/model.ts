import { t, type UnwrapSchema } from 'elysia'
import { ItemTypeSchema } from '../../components/schemas'

export const ItemTypesModel = {
  item_types_listQuery: t.Object({
    group_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
  }),
  item_types_listResponse200: t.Array(ItemTypeSchema),
} as const

export type ItemTypesModel = {
  [k in keyof typeof ItemTypesModel]: UnwrapSchema<(typeof ItemTypesModel)[k]>
}
