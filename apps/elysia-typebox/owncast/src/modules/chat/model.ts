import { t, type UnwrapSchema } from 'elysia'

export const ChatModel = {
  GetChatMessagesQuery: t.Object({ accessToken: t.String() }),
  RegisterAnonymousChatUserHeaders: t.Object({ 'x-forwarded-user': t.Optional(t.String()) }),
  RegisterAnonymousChatUserBody: t.Object({ displayName: t.Optional(t.String()) }),
  UpdateMessageVisibilityQuery: t.Object({ accessToken: t.String() }),
  UpdateUserEnabledQuery: t.Object({ accessToken: t.String() }),
  UpdateUserEnabledBody: t.Object({
    userId: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
  }),
} as const

export type ChatModel = { [k in keyof typeof ChatModel]: UnwrapSchema<(typeof ChatModel)[k]> }
