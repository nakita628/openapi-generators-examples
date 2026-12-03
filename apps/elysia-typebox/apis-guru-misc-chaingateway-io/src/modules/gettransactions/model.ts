import { t, type UnwrapSchema } from 'elysia'

export const GettransactionsModel = {
  getTransactionsHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GettransactionsModel = {
  [k in keyof typeof GettransactionsModel]: UnwrapSchema<(typeof GettransactionsModel)[k]>
}
