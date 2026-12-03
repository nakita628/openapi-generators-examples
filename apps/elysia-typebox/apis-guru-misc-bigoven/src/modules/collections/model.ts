import { t, type UnwrapSchema } from 'elysia'
import { BigOvenModelAPI2CollectionInfoSchema } from '../../components/schemas'

export const CollectionsModel = {
  Collection_CollectionsQuery: t.Object({ test: t.Optional(t.String()) }),
  Collection_CollectionsResponse200: t.Array(BigOvenModelAPI2CollectionInfoSchema),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
