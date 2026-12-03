import { t, type UnwrapSchema } from 'elysia'

export const GetblockModel = {
  getBlockHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type GetblockModel = {
  [k in keyof typeof GetblockModel]: UnwrapSchema<(typeof GetblockModel)[k]>
}
