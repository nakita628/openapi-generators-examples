import { t, type UnwrapSchema } from 'elysia'

export const KeystoreModel = {
  getKeystoreParams: t.Object({ intermediatePath: t.String(), authorizableId: t.String() }),
} as const

export type KeystoreModel = {
  [k in keyof typeof KeystoreModel]: UnwrapSchema<(typeof KeystoreModel)[k]>
}
