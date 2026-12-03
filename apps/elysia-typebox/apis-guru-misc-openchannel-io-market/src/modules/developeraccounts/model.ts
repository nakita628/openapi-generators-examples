import { t, type UnwrapSchema } from 'elysia'

export const DeveloperaccountsModel = {
  getDeveloperAccountsQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getDeveloperAccountsByDeveloperAccountIdParams: t.Object({ developerAccountId: t.String() }),
  postDeveloperAccountsByDeveloperAccountIdParams: t.Object({ developerAccountId: t.String() }),
  postDeveloperAccountsByDeveloperAccountIdQuery: t.Object({
    developerId: t.String(),
    email: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
  deleteDeveloperAccountsByDeveloperAccountIdParams: t.Object({ developerAccountId: t.String() }),
  patchDeveloperAccountsByDeveloperAccountIdParams: t.Object({ developerAccountId: t.String() }),
  patchDeveloperAccountsByDeveloperAccountIdQuery: t.Object({
    developerId: t.String(),
    email: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
} as const

export type DeveloperaccountsModel = {
  [k in keyof typeof DeveloperaccountsModel]: UnwrapSchema<(typeof DeveloperaccountsModel)[k]>
}
