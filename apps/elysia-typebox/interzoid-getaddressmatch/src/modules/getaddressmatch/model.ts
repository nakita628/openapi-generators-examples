import { t, type UnwrapSchema } from 'elysia'

export const GetaddressmatchModel = {
  getaddressmatchQuery: t.Object({ license: t.String(), address: t.String() }),
  getaddressmatchResponse200: t.Object({
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Simkey: t.Optional(t.String()),
  }),
} as const

export type GetaddressmatchModel = {
  [k in keyof typeof GetaddressmatchModel]: UnwrapSchema<(typeof GetaddressmatchModel)[k]>
}
