import { t, type UnwrapSchema } from 'elysia'

export const SendethereumModel = {
  sendEthereumHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type SendethereumModel = {
  [k in keyof typeof SendethereumModel]: UnwrapSchema<(typeof SendethereumModel)[k]>
}
