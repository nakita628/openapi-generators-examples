import { t, type UnwrapSchema } from 'elysia'

export const CommoditiesModel = {
  GetCommoditiesQuery: t.Object({
    symbol: t.Optional(t.String()),
    category: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type CommoditiesModel = {
  [k in keyof typeof CommoditiesModel]: UnwrapSchema<(typeof CommoditiesModel)[k]>
}
