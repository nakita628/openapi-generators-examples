import { t, type UnwrapSchema } from 'elysia'

export const ImportaddressModel = {
  importAddressHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type ImportaddressModel = {
  [k in keyof typeof ImportaddressModel]: UnwrapSchema<(typeof ImportaddressModel)[k]>
}
