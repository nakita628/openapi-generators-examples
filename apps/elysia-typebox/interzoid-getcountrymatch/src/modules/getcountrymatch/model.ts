import { t, type UnwrapSchema } from 'elysia'

export const GetcountrymatchModel = {
  getcountrymatchQuery: t.Object({ license: t.String(), country: t.String() }),
  getcountrymatchResponse200: t.Object({
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Simkey: t.Optional(t.String()),
  }),
} as const

export type GetcountrymatchModel = {
  [k in keyof typeof GetcountrymatchModel]: UnwrapSchema<(typeof GetcountrymatchModel)[k]>
}
