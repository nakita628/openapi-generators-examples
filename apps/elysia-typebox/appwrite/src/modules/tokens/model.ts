import { t, type UnwrapSchema } from 'elysia'

export const TokensModel = {
  tokensListParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  tokensListQuery: t.Object({ queries: t.Optional(t.String({ default: [] })) }),
  tokensCreateFileTokenParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  tokensCreateFileTokenBody: t.Object({
    expire: t.Optional(t.String({ description: 'Token expiry date' })),
  }),
  tokensGetParams: t.Object({ tokenId: t.String() }),
  tokensDeleteParams: t.Object({ tokenId: t.String() }),
  tokensUpdateParams: t.Object({ tokenId: t.String() }),
  tokensUpdateBody: t.Object({
    expire: t.Optional(t.String({ description: 'File token expiry date' })),
  }),
} as const

export type TokensModel = { [k in keyof typeof TokensModel]: UnwrapSchema<(typeof TokensModel)[k]> }
