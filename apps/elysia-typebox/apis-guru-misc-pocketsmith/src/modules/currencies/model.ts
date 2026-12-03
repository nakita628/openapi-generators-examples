import { t, type UnwrapSchema } from 'elysia'
import { CurrencySchema } from '../../components/schemas'

export const CurrenciesModel = {
  getCurrenciesResponse200: t.Array(CurrencySchema),
  getCurrenciesByIdParams: t.Object({ id: t.String() }),
} as const

export type CurrenciesModel = {
  [k in keyof typeof CurrenciesModel]: UnwrapSchema<(typeof CurrenciesModel)[k]>
}
