import { t, type UnwrapSchema } from 'elysia'

export const GetcitystandardModel = {
  getcitystandardQuery: t.Object({ license: t.String(), city: t.String() }),
  getcitystandardResponse200: t.Object({
    CityStandard: t.Optional(t.String()),
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
  }),
} as const

export type GetcitystandardModel = {
  [k in keyof typeof GetcitystandardModel]: UnwrapSchema<(typeof GetcitystandardModel)[k]>
}
