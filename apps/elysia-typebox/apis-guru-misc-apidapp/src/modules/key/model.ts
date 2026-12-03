import { t, type UnwrapSchema } from 'elysia'

export const KeyModel = {
  getKeyQuery: t.Object({ token: t.Optional(t.String()) }),
  deleteKeyByKeyParams: t.Object({ key: t.String() }),
  optionsKeyByKeyParams: t.Object({ key: t.String() }),
} as const

export type KeyModel = { [k in keyof typeof KeyModel]: UnwrapSchema<(typeof KeyModel)[k]> }
