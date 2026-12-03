import { t, type UnwrapSchema } from 'elysia'

export const CollectionsRemoveUserModel = {
  collectionsRemoveUserBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Identifier for the collection' }),
    userId: t.String({
      format: 'uuid',
      description: 'Identifier for the user to remove from the collection',
    }),
  }),
  collectionsRemoveUserResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  collectionsRemoveUserResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsRemoveUserModel = {
  [k in keyof typeof CollectionsRemoveUserModel]: UnwrapSchema<
    (typeof CollectionsRemoveUserModel)[k]
  >
}
