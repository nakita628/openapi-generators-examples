import { t, type UnwrapSchema } from 'elysia'
import { CurrencyDefinitionSchema, MetaSchema } from '../../components/schemas'

export const CurrenciesModel = {
  listCurrenciesResponse200: t.Object({
    data: t.Array(CurrencyDefinitionSchema),
    meta: MetaSchema,
  }),
} as const

export type CurrenciesModel = {
  [k in keyof typeof CurrenciesModel]: UnwrapSchema<(typeof CurrenciesModel)[k]>
}
