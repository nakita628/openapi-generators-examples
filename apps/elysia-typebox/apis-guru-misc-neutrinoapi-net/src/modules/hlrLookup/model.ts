import { t, type UnwrapSchema } from 'elysia'

export const HlrLookupModel = {
  HLRLookupQuery: t.Object({ number: t.String(), 'country-code': t.Optional(t.String()) }),
} as const

export type HlrLookupModel = {
  [k in keyof typeof HlrLookupModel]: UnwrapSchema<(typeof HlrLookupModel)[k]>
}
