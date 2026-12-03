import { t, type UnwrapSchema } from 'elysia'

export const KeysModel = {
  list_api_keysQuery: t.Object({
    offset: t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }),
    limit: t.Integer({ minimum: 0, maximum: 9007199254740991, default: 20 }),
  }),
  get_api_keyParams: t.Object({ uidOrKey: t.String() }),
  delete_api_keyParams: t.Object({ uidOrKey: t.String() }),
  patch_api_keyParams: t.Object({ uidOrKey: t.String() }),
} as const

export type KeysModel = { [k in keyof typeof KeysModel]: UnwrapSchema<(typeof KeysModel)[k]> }
