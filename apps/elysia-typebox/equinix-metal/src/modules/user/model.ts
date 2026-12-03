import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  findCurrentUserQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateCurrentUserQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findAPIKeysQuery: t.Object({
    search: t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
  }),
  createAPIKeyQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  deleteUserAPIKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findEnsureOtpParams: t.Object({ otp: t.String() }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
