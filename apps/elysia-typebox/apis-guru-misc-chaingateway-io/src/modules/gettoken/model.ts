import { t, type UnwrapSchema } from 'elysia'

export const GettokenModel = {
  getTokenHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GettokenModel = {
  [k in keyof typeof GettokenModel]: UnwrapSchema<(typeof GettokenModel)[k]>
}
