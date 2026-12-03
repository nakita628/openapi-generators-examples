import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    login: t.Optional(t.Array(t.String())),
  }),
  updateUserQuery: t.Object({ description: t.Optional(t.String()) }),
  getUserBlockListQuery: t.Object({
    broadcaster_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  blockUserQuery: t.Object({
    target_user_id: t.String(),
    source_context: t.Optional(t.UnionEnum(['chat', 'whisper'], { default: undefined })),
    reason: t.Optional(t.UnionEnum(['harassment', 'spam', 'other'], { default: undefined })),
  }),
  unblockUserQuery: t.Object({ target_user_id: t.String() }),
  getUserActiveExtensionsQuery: t.Object({ user_id: t.Optional(t.String()) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
