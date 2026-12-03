import { t, type UnwrapSchema } from 'elysia'

export const GetexchangerateModel = {
  getExchangeRateHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GetexchangerateModel = {
  [k in keyof typeof GetexchangerateModel]: UnwrapSchema<(typeof GetexchangerateModel)[k]>
}
