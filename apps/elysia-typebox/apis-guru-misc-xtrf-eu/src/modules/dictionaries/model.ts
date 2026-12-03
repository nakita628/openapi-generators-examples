import { t, type UnwrapSchema } from 'elysia'

export const DictionariesModel = {
  getByIsoCodeParams: t.Object({ isoCode: t.String() }),
  createExchangeRateParams: t.Object({ isoCode: t.String() }),
  getActiveByTypeParams: t.Object({ type: t.String() }),
  getActiveByTypeQuery: t.Object({ nameEquals: t.Optional(t.String()) }),
  getAllByTypeParams: t.Object({ type: t.String() }),
  getAllByTypeQuery: t.Object({ nameEquals: t.Optional(t.String()) }),
  getByTypeAndIdParams: t.Object({
    type: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type DictionariesModel = {
  [k in keyof typeof DictionariesModel]: UnwrapSchema<(typeof DictionariesModel)[k]>
}
