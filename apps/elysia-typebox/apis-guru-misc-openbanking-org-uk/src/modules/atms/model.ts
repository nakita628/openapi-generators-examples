import { t, type UnwrapSchema } from 'elysia'

export const AtmsModel = {
  getAtmsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  headAtmsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
} as const

export type AtmsModel = { [k in keyof typeof AtmsModel]: UnwrapSchema<(typeof AtmsModel)[k]> }
