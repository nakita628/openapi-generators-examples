import { t, type UnwrapSchema } from 'elysia'

export const AddressModel = {
  postAddressAutocompleteHeaders: t.Object({
    'galaxy-ap-name': t.Optional(t.String()),
    'galaxy-ap-password': t.Optional(t.String()),
    'galaxy-search-type': t.Optional(t.String()),
  }),
  postAddressAutocompleteBody: t.Object(
    { Input: t.Optional(t.String()) },
    { example: { Input: '1821 Q' } },
  ),
} as const

export type AddressModel = {
  [k in keyof typeof AddressModel]: UnwrapSchema<(typeof AddressModel)[k]>
}
