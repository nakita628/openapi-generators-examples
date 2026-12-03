import { t, type UnwrapSchema } from 'elysia'

export const PricingModel = {
  postPricingBundlePricingHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPricingCompetitivePricingHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPricingCostPlusPricingHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPricingDecoyPricingHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPricingOddPricingHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPricingPenetrationPricingHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPricingPriceElasticityOfDemandHeaders: t.Object({ token: t.Optional(t.String()) }),
} as const

export type PricingModel = {
  [k in keyof typeof PricingModel]: UnwrapSchema<(typeof PricingModel)[k]>
}
