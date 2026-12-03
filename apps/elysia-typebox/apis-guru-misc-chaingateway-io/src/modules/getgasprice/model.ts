import { t, type UnwrapSchema } from 'elysia'

export const GetgaspriceModel = {
  getGasPriceHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GetgaspriceModel = {
  [k in keyof typeof GetgaspriceModel]: UnwrapSchema<(typeof GetgaspriceModel)[k]>
}
