import { t, type UnwrapSchema } from 'elysia'

export const GetareacodeModel = {
  getareacodeQuery: t.Object({ license: t.String(), areacode: t.String() }),
  getareacodeResponse200: t.Object({
    Abbreviation: t.Optional(t.String()),
    AreaCode: t.Optional(t.String()),
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Locale: t.Optional(t.String()),
    PrimaryCity: t.Optional(t.String()),
  }),
} as const

export type GetareacodeModel = {
  [k in keyof typeof GetareacodeModel]: UnwrapSchema<(typeof GetareacodeModel)[k]>
}
