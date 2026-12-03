import { t, type UnwrapSchema } from 'elysia'

export const UseraccountsModel = {
  getUserAccountsQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUserAccountsByUserAccountIdParams: t.Object({ userAccountId: t.String() }),
  postUserAccountsByUserAccountIdParams: t.Object({ userAccountId: t.String() }),
  postUserAccountsByUserAccountIdQuery: t.Object({
    userId: t.String(),
    email: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
  deleteUserAccountsByUserAccountIdParams: t.Object({ userAccountId: t.String() }),
  patchUserAccountsByUserAccountIdParams: t.Object({ userAccountId: t.String() }),
  patchUserAccountsByUserAccountIdQuery: t.Object({
    userId: t.String(),
    email: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
} as const

export type UseraccountsModel = {
  [k in keyof typeof UseraccountsModel]: UnwrapSchema<(typeof UseraccountsModel)[k]>
}
