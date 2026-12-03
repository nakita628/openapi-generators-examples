import { t, type UnwrapSchema } from 'elysia'

export const HelpModel = {
  getListOfCountriesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getListOfCountriesResponse200: t.Array(
    t.Object({
      'alpha-2-code': t.Optional(t.String()),
      'alpha-3-code': t.Optional(t.String()),
      latitude: t.Optional(t.Number({ format: 'float' })),
      longitude: t.Optional(t.Number({ format: 'float' })),
      name: t.Optional(t.String()),
    }),
  ),
} as const

export type HelpModel = { [k in keyof typeof HelpModel]: UnwrapSchema<(typeof HelpModel)[k]> }
