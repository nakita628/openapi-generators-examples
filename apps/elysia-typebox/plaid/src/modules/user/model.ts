import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  userCreateHeaders: t.Object({
    'plaid-new-user-api-enabled': t.Optional(t.Boolean({ default: false })),
  }),
  userGetHeaders: t.Object({
    'plaid-new-user-api-enabled': t.Optional(t.Boolean({ default: false })),
  }),
  userIdentityRemoveHeaders: t.Object({
    'plaid-new-user-api-enabled': t.Optional(t.Boolean({ default: false })),
  }),
  userUpdateHeaders: t.Object({
    'plaid-new-user-api-enabled': t.Optional(t.Boolean({ default: false })),
  }),
  userRemoveHeaders: t.Object({
    'plaid-new-user-api-enabled': t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
