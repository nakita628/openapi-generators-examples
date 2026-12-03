import { t, type UnwrapSchema } from 'elysia'

export const TokensModel = {
  checkTokenParams: t.Object({ tokenId: t.String(), tokenName: t.String() }),
  getTokenPriceParams: t.Object({ tokenId: t.String() }),
} as const

export type TokensModel = { [k in keyof typeof TokensModel]: UnwrapSchema<(typeof TokensModel)[k]> }
