import { t, type UnwrapSchema } from 'elysia'

export const NameModel = {
  getByRealmNameParams: t.Object({ realm: t.String() }),
  getByRealmNameResponse2XX: t.Object({}),
} as const

export type NameModel = { [k in keyof typeof NameModel]: UnwrapSchema<(typeof NameModel)[k]> }
