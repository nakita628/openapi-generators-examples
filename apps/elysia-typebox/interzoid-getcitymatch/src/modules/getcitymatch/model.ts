import { t, type UnwrapSchema } from 'elysia'

export const GetcitymatchModel = {
  getcitymatchQuery: t.Object({ license: t.String(), city: t.String() }),
  getcitymatchResponse200: t.Object({
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Simkey: t.Optional(t.String()),
  }),
} as const

export type GetcitymatchModel = {
  [k in keyof typeof GetcitymatchModel]: UnwrapSchema<(typeof GetcitymatchModel)[k]>
}
