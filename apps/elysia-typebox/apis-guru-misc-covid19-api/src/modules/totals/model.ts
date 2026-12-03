import { t, type UnwrapSchema } from 'elysia'

export const TotalsModel = {
  getLatestTotalsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getLatestTotalsResponse200: t.Array(
    t.Object({
      confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      critical: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      lastChange: t.Optional(t.Date()),
      lastUpdate: t.Optional(t.Date()),
      recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
} as const

export type TotalsModel = { [k in keyof typeof TotalsModel]: UnwrapSchema<(typeof TotalsModel)[k]> }
