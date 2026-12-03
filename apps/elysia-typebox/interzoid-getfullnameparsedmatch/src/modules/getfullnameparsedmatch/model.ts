import { t, type UnwrapSchema } from 'elysia'

export const GetfullnameparsedmatchModel = {
  getfullnameparsedmatchQuery: t.Object({
    license: t.String(),
    firstname: t.String(),
    lastname: t.String(),
  }),
  getfullnameparsedmatchResponse200: t.Object({
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Simkey: t.Optional(t.String()),
  }),
} as const

export type GetfullnameparsedmatchModel = {
  [k in keyof typeof GetfullnameparsedmatchModel]: UnwrapSchema<
    (typeof GetfullnameparsedmatchModel)[k]
  >
}
