import { t, type UnwrapSchema } from 'elysia'

export const GetfullnamematchModel = {
  getfullnamematchQuery: t.Object({ license: t.String(), fullname: t.String() }),
  getfullnamematchResponse200: t.Object({
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Simkey: t.Optional(t.String()),
  }),
} as const

export type GetfullnamematchModel = {
  [k in keyof typeof GetfullnamematchModel]: UnwrapSchema<(typeof GetfullnamematchModel)[k]>
}
