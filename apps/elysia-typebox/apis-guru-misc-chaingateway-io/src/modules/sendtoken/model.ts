import { t, type UnwrapSchema } from 'elysia'

export const SendtokenModel = {
  sendTokenHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type SendtokenModel = {
  [k in keyof typeof SendtokenModel]: UnwrapSchema<(typeof SendtokenModel)[k]>
}
