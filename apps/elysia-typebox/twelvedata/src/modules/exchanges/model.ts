import { t, type UnwrapSchema } from 'elysia'

export const ExchangesModel = {
  GetExchangesQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
          'American Depositary Receipt',
          'Bond',
          'Bond Fund',
          'Closed-end Fund',
          'Common Stock',
          'Depositary Receipt',
          'Digital Currency',
          'ETF',
          'Exchange-Traded Note',
          'Global Depositary Receipt',
          'Limited Partnership',
          'Mutual Fund',
          'Physical Currency',
          'Preferred Stock',
          'REIT',
          'Right',
          'Structured Product',
          'Trust',
          'Unit',
          'Warrant',
        ],
        { default: undefined },
      ),
    ),
    name: t.Optional(t.String()),
    code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    show_plan: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type ExchangesModel = {
  [k in keyof typeof ExchangesModel]: UnwrapSchema<(typeof ExchangesModel)[k]>
}
