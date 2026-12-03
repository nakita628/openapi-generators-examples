import { t, type UnwrapSchema } from 'elysia'

export const EcModel = {
  getEcQuery: t.Object({
    password: t.String(),
    outputFormat: t.Optional(t.String()),
    penalty: t.Optional(t.Number()),
    reqId: t.Optional(t.String()),
  }),
} as const

export type EcModel = { [k in keyof typeof EcModel]: UnwrapSchema<(typeof EcModel)[k]> }
