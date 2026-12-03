import { t, type UnwrapSchema } from 'elysia'

export const AddressesModel = {
  deleteAddressParams: t.Object({ address: t.String() }),
  getAllKeysParams: t.Object({ address: t.String() }),
  addKeyParams: t.Object({ address: t.String() }),
  getKeyParams: t.Object({ address: t.String(), key: t.String() }),
  updateKeyParams: t.Object({ address: t.String(), key: t.String() }),
  deleteKeyParams: t.Object({ address: t.String(), key: t.String() }),
} as const

export type AddressesModel = {
  [k in keyof typeof AddressesModel]: UnwrapSchema<(typeof AddressesModel)[k]>
}
