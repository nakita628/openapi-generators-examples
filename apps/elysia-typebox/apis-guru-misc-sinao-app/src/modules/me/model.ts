import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  accountUpdateQuery: t.Object({
    civility: t.Optional(t.String()),
    firstname: t.Optional(t.String()),
    lastname: t.Optional(t.String()),
    password: t.Optional(t.String()),
    email: t.Optional(t.String({ format: 'email' })),
    image: t.Optional(t.File()),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
