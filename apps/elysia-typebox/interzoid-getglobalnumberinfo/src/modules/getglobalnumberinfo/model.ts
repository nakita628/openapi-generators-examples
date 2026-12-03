import { t, type UnwrapSchema } from 'elysia'

export const GetglobalnumberinfoModel = {
  getglobalnumberinfoQuery: t.Object({ license: t.String(), intlnumber: t.String() }),
  getglobalnumberinfoResponse200: t.Object({
    Code: t.Optional(t.String()),
    Country: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Language2: t.Optional(t.String()),
    Language3: t.Optional(t.String()),
    Mobile: t.Optional(t.String()),
    PrimaryCity: t.Optional(t.String()),
    PrimaryLanguage: t.Optional(t.String()),
    Region: t.Optional(t.String()),
    Wealth: t.Optional(t.String()),
  }),
} as const

export type GetglobalnumberinfoModel = {
  [k in keyof typeof GetglobalnumberinfoModel]: UnwrapSchema<(typeof GetglobalnumberinfoModel)[k]>
}
