import { t, type UnwrapSchema } from 'elysia'

export const GetethereumbalanceModel = {
  getEthereumBalanceHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GetethereumbalanceModel = {
  [k in keyof typeof GetethereumbalanceModel]: UnwrapSchema<(typeof GetethereumbalanceModel)[k]>
}
