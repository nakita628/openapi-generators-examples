import { t, type UnwrapSchema } from 'elysia'

export const KeysModel = { getByRealmKeysParams: t.Object({ realm: t.String() }) } as const

export type KeysModel = { [k in keyof typeof KeysModel]: UnwrapSchema<(typeof KeysModel)[k]> }
