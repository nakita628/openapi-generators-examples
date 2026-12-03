import { t, type UnwrapSchema } from 'elysia'

export const CustomModel = {
  emoji_fetch_fetch_emojiParams: t.Object({ emoji_id: t.String() }),
  emoji_create_create_emojiParams: t.Object({ emoji_id: t.String() }),
  emoji_create_create_emojiHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  emoji_delete_delete_emojiParams: t.Object({ emoji_id: t.String() }),
  emoji_delete_delete_emojiHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  emoji_edit_edit_emojiParams: t.Object({ emoji_id: t.String() }),
  emoji_edit_edit_emojiHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
} as const

export type CustomModel = { [k in keyof typeof CustomModel]: UnwrapSchema<(typeof CustomModel)[k]> }
