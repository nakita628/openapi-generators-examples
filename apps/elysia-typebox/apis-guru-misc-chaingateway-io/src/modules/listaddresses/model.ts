import { t, type UnwrapSchema } from 'elysia'

export const ListaddressesModel = {
  listAddressesHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type ListaddressesModel = {
  [k in keyof typeof ListaddressesModel]: UnwrapSchema<(typeof ListaddressesModel)[k]>
}
