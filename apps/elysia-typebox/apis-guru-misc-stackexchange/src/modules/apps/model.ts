import { t, type UnwrapSchema } from 'elysia'

export const AppsModel = {
  getAppsByAccessTokensDeAuthenticateParams: t.Object({ accessTokens: t.String() }),
  getAppsByAccessTokensDeAuthenticateQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
} as const

export type AppsModel = { [k in keyof typeof AppsModel]: UnwrapSchema<(typeof AppsModel)[k]> }
