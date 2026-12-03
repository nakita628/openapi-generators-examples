import { t, type UnwrapSchema } from 'elysia'
import { NavigationNodeSchema } from '../../components/schemas'

export const CollectionsDocumentsModel = {
  collectionsDocumentsBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
  }),
  collectionsDocumentsResponse200: t.Object({
    data: t.Optional(t.Array(NavigationNodeSchema, { example: [] })),
  }),
  collectionsDocumentsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsDocumentsModel = {
  [k in keyof typeof CollectionsDocumentsModel]: UnwrapSchema<(typeof CollectionsDocumentsModel)[k]>
}
