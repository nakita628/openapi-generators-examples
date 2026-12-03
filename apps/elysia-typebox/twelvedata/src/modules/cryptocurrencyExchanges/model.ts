import { t, type UnwrapSchema } from 'elysia'

export const CryptocurrencyExchangesModel = {
  GetCryptocurrencyExchangesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
  }),
} as const

export type CryptocurrencyExchangesModel = {
  [k in keyof typeof CryptocurrencyExchangesModel]: UnwrapSchema<
    (typeof CryptocurrencyExchangesModel)[k]
  >
}
