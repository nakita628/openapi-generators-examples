import { t, type UnwrapSchema } from 'elysia'

export const BinLookupModel = {
  BINLookupQuery: t.Object({ 'bin-number': t.String(), 'customer-ip': t.Optional(t.String()) }),
} as const

export type BinLookupModel = {
  [k in keyof typeof BinLookupModel]: UnwrapSchema<(typeof BinLookupModel)[k]>
}
