import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getByRealmParams: t.Object({ realm: t.String() }),
  putByRealmParams: t.Object({ realm: t.String() }),
  deleteByRealmParams: t.Object({ realm: t.String() }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
