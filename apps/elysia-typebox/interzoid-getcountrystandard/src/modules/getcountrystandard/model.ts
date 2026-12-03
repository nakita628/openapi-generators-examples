import { t, type UnwrapSchema } from 'elysia'

export const GetcountrystandardModel = {
  getcountrystandardQuery: t.Object({ license: t.String(), country: t.String() }),
  getcountrystandardResponse200: t.Object({
    Code: t.Optional(t.String()),
    CountryStandard: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
  }),
} as const

export type GetcountrystandardModel = {
  [k in keyof typeof GetcountrystandardModel]: UnwrapSchema<(typeof GetcountrystandardModel)[k]>
}
