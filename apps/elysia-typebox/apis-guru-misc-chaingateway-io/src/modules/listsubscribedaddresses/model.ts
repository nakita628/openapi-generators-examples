import { t, type UnwrapSchema } from 'elysia'

export const ListsubscribedaddressesModel = {
  listSubscribedAddressesHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type ListsubscribedaddressesModel = {
  [k in keyof typeof ListsubscribedaddressesModel]: UnwrapSchema<
    (typeof ListsubscribedaddressesModel)[k]
  >
}
