import { t, type UnwrapSchema } from 'elysia'

export const DeleteaddressModel = {
  deleteAddressHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type DeleteaddressModel = {
  [k in keyof typeof DeleteaddressModel]: UnwrapSchema<(typeof DeleteaddressModel)[k]>
}
