import { t, type UnwrapSchema } from 'elysia'

export const GetcompanymatchModel = {
  getcompanymatchQuery: t.Object({ license: t.String(), company: t.String() }),
  getcompanymatchResponse200: t.Object({
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Simkey: t.Optional(t.String()),
  }),
} as const

export type GetcompanymatchModel = {
  [k in keyof typeof GetcompanymatchModel]: UnwrapSchema<(typeof GetcompanymatchModel)[k]>
}
