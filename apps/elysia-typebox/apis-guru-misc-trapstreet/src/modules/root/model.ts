import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getByAddressParams: t.Object({ address: t.String() }),
  getByAddressResponse200: t.Object({
    description: t.Optional(t.String()),
    trap: t.Optional(t.Boolean()),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
