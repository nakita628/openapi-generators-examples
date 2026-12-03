import { t, type UnwrapSchema } from 'elysia'

export const BinModel = {
  getQueryQuery: t.Object({
    path: t.String(),
    'p.limit': t.Number(),
    '1_property': t.String(),
    '1_property.value': t.String(),
  }),
  getQueryResponsedefault: t.String(),
  postQueryQuery: t.Object({
    path: t.String(),
    'p.limit': t.Number(),
    '1_property': t.String(),
    '1_property.value': t.String(),
  }),
  postQueryResponsedefault: t.String(),
} as const

export type BinModel = { [k in keyof typeof BinModel]: UnwrapSchema<(typeof BinModel)[k]> }
