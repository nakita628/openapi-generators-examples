import { t, type UnwrapSchema } from 'elysia'

export const LookupModel = {
  LookupQuery: t.Object({
    type: t.String(),
    number: t.Array(t.String()),
    json: t.Optional(t.String()),
  }),
  LookupCnamQuery: t.Object({ number: t.Array(t.String()) }),
  LookupFormatQuery: t.Object({ number: t.Array(t.String()) }),
  LookupHlrQuery: t.Object({ number: t.Array(t.String()) }),
  LookupMnpQuery: t.Object({ number: t.Array(t.String()), json: t.Optional(t.String()) }),
} as const

export type LookupModel = { [k in keyof typeof LookupModel]: UnwrapSchema<(typeof LookupModel)[k]> }
