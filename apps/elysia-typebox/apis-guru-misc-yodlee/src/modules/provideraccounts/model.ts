import { t, type UnwrapSchema } from 'elysia'

export const ProvideraccountsModel = {
  getAllProviderAccountsQuery: t.Object({
    include: t.Optional(t.String()),
    providerIds: t.Optional(t.String()),
  }),
  editCredentialsOrRefreshProviderAccountQuery: t.Object({ providerAccountIds: t.String() }),
  getProviderAccountProfilesQuery: t.Object({ providerAccountId: t.Optional(t.String()) }),
  getProviderAccountParams: t.Object({
    providerAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProviderAccountQuery: t.Object({
    include: t.Optional(t.String()),
    requestId: t.Optional(t.String()),
  }),
  deleteProviderAccountParams: t.Object({
    providerAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updatePreferencesParams: t.Object({
    providerAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ProvideraccountsModel = {
  [k in keyof typeof ProvideraccountsModel]: UnwrapSchema<(typeof ProvideraccountsModel)[k]>
}
