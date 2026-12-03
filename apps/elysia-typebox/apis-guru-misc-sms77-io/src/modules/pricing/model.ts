import { t, type UnwrapSchema } from 'elysia'

export const PricingModel = {
  PricingQuery: t.Object({ country: t.Optional(t.String()), format: t.Optional(t.String()) }),
} as const

export type PricingModel = {
  [k in keyof typeof PricingModel]: UnwrapSchema<(typeof PricingModel)[k]>
}
