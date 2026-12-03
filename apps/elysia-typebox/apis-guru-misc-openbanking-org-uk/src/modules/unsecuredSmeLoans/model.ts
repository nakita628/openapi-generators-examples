import { t, type UnwrapSchema } from 'elysia'

export const UnsecuredSmeLoansModel = {
  getUnsecuredSmeLoansHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  headUnsecuredSmeLoansHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
} as const

export type UnsecuredSmeLoansModel = {
  [k in keyof typeof UnsecuredSmeLoansModel]: UnwrapSchema<(typeof UnsecuredSmeLoansModel)[k]>
}
