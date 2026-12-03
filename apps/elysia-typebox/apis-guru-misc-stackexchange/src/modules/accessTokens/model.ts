import { t, type UnwrapSchema } from 'elysia'

export const AccessTokensModel = {
  getAccessTokensByAccessTokensParams: t.Object({ accessTokens: t.String() }),
  getAccessTokensByAccessTokensQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
  getAccessTokensByAccessTokensInvalidateParams: t.Object({ accessTokens: t.String() }),
  getAccessTokensByAccessTokensInvalidateQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
} as const

export type AccessTokensModel = {
  [k in keyof typeof AccessTokensModel]: UnwrapSchema<(typeof AccessTokensModel)[k]>
}
