import { t, type UnwrapSchema } from 'elysia'

export const FiltersModel = {
  getFiltersHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getFiltersByEndpointParams: t.Object({
    endpoint: t.UnionEnum(['entries', 'inflections', 'translations'], { default: undefined }),
  }),
  getFiltersByEndpointHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type FiltersModel = {
  [k in keyof typeof FiltersModel]: UnwrapSchema<(typeof FiltersModel)[k]>
}
