import { t, type UnwrapSchema } from 'elysia'

export const KeysModel = {
  getKeyParams: t.Object({ keyId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  deleteKeyParams: t.Object({ keyId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
} as const

export type KeysModel = { [k in keyof typeof KeysModel]: UnwrapSchema<(typeof KeysModel)[k]> }
