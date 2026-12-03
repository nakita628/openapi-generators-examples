import { t, type UnwrapSchema } from 'elysia'

export const SymbolSearchModel = {
  GetSymbolSearchQuery: t.Object({
    symbol: t.String(),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 120, default: 30 })),
    show_plan: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type SymbolSearchModel = {
  [k in keyof typeof SymbolSearchModel]: UnwrapSchema<(typeof SymbolSearchModel)[k]>
}
