import { t, type UnwrapSchema } from 'elysia'

export const ElementModel = {
  getElementQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getElementSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postElementSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postElementSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Element name' })),
    symbol: t.Optional(t.String({ description: 'Element symbol' })),
    transuranium: t.Optional(
      t.BooleanString({ description: 'Whether it should be a transuranium' }),
    ),
    gammaSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should belong to Gamma series' }),
    ),
    hypersonicSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should belong to Hypersonic series' }),
    ),
    megaSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should belong to Mega series' }),
    ),
    omegaSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should belong to Omega series' }),
    ),
    transonicSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should belong to Transonic series' }),
    ),
    worldSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should belong to World series' }),
    ),
  }),
} as const

export type ElementModel = {
  [k in keyof typeof ElementModel]: UnwrapSchema<(typeof ElementModel)[k]>
}
