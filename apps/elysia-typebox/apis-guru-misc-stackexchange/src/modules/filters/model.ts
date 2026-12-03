import { t, type UnwrapSchema } from 'elysia'

export const FiltersModel = {
  getFiltersCreateQuery: t.Object({
    base: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    include: t.Optional(t.String()),
    unsafe: t.Optional(t.Boolean()),
  }),
  getFiltersByFiltersParams: t.Object({ filters: t.String() }),
} as const

export type FiltersModel = {
  [k in keyof typeof FiltersModel]: UnwrapSchema<(typeof FiltersModel)[k]>
}
