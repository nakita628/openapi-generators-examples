import { t, type UnwrapSchema } from 'elysia'

export const AddressesModel = {
  GetAutocompletePlacesHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  GetAutocompletePlacesDetailsHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
} as const

export type AddressesModel = {
  [k in keyof typeof AddressesModel]: UnwrapSchema<(typeof AddressesModel)[k]>
}
