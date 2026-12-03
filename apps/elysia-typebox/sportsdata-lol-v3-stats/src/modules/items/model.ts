import { t, type UnwrapSchema } from 'elysia'
import { ItemSchema } from '../../components/schemas'

export const ItemsModel = {
  ItemsParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  ItemsResponse200: t.Array(ItemSchema),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
