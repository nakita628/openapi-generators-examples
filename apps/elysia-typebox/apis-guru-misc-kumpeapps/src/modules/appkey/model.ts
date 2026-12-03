import { t, type UnwrapSchema } from 'elysia'

export const AppkeyModel = {
  appkey_putQuery: t.Object({ app_key: t.String() }),
  appkey_postQuery: t.Object({
    username: t.String(),
    password: t.String(),
    supportsYubikey: t.Boolean(),
  }),
  appkey_patchQuery: t.Object({ app_key: t.String(), comments: t.Optional(t.String()) }),
} as const

export type AppkeyModel = { [k in keyof typeof AppkeyModel]: UnwrapSchema<(typeof AppkeyModel)[k]> }
