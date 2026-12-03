import { t, type UnwrapSchema } from 'elysia'
import { API2GroceryListDepartmentResultSchema } from '../../components/schemas'

export const GrocerylistModel = {
  GroceryList_DepartmentResponse200: t.Array(API2GroceryListDepartmentResultSchema),
  GroceryList_GroceryListItemGuidParams: t.Object({ guid: t.String() }),
  GroceryList_DeleteItemByGuidParams: t.Object({ guid: t.String() }),
} as const

export type GrocerylistModel = {
  [k in keyof typeof GrocerylistModel]: UnwrapSchema<(typeof GrocerylistModel)[k]>
}
