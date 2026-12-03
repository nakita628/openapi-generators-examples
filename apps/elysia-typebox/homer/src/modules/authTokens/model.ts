import { t, type UnwrapSchema } from 'elysia'

export const AuthTokensModel = {
  authTokensListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'filter[name]': t.Optional(t.String()),
    'filter[active]': t.Optional(t.Boolean()),
  }),
  authTokensGetParams: t.Object({ tokenId: t.String() }),
  authTokensUpdateParams: t.Object({ tokenId: t.String() }),
  authTokensDeleteParams: t.Object({ tokenId: t.String() }),
} as const

export type AuthTokensModel = {
  [k in keyof typeof AuthTokensModel]: UnwrapSchema<(typeof AuthTokensModel)[k]>
}
