import { t, type UnwrapSchema } from 'elysia'

export const CollectionsRemoveGroupModel = {
  collectionsRemoveGroupBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Identifier for the collection' }),
    groupId: t.String({ format: 'uuid' }),
  }),
  collectionsRemoveGroupResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
  collectionsRemoveGroupResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsRemoveGroupModel = {
  [k in keyof typeof CollectionsRemoveGroupModel]: UnwrapSchema<
    (typeof CollectionsRemoveGroupModel)[k]
  >
}
