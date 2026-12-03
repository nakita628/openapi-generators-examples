import { t, type UnwrapSchema } from 'elysia'

export const GettokenbalanceModel = {
  getTokenBalanceHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GettokenbalanceModel = {
  [k in keyof typeof GettokenbalanceModel]: UnwrapSchema<(typeof GettokenbalanceModel)[k]>
}
