import { t, type UnwrapSchema } from 'elysia'

export const EmojiModel = {
  emojiQuery: t.Object({
    locale: t.Optional(t.String()),
    spritesheets: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type EmojiModel = { [k in keyof typeof EmojiModel]: UnwrapSchema<(typeof EmojiModel)[k]> }
