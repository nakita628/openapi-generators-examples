import { t, type UnwrapSchema } from 'elysia'

export const MarketplaceModel = {
  getAutomotivePartsCompatibilityPoliciesParams: t.Object({ marketplace_id: t.String() }),
  getAutomotivePartsCompatibilityPoliciesQuery: t.Object({ filter: t.Optional(t.String()) }),
  getExtendedProducerResponsibilityPoliciesParams: t.Object({ marketplace_id: t.String() }),
  getExtendedProducerResponsibilityPoliciesQuery: t.Object({ filter: t.Optional(t.String()) }),
  getHazardousMaterialsLabelsParams: t.Object({ marketplace_id: t.String() }),
  getItemConditionPoliciesParams: t.Object({ marketplace_id: t.String() }),
  getItemConditionPoliciesQuery: t.Object({ filter: t.Optional(t.String()) }),
  getListingStructurePoliciesParams: t.Object({ marketplace_id: t.String() }),
  getListingStructurePoliciesQuery: t.Object({ filter: t.Optional(t.String()) }),
  getNegotiatedPricePoliciesParams: t.Object({ marketplace_id: t.String() }),
  getNegotiatedPricePoliciesQuery: t.Object({ filter: t.Optional(t.String()) }),
  getReturnPoliciesParams: t.Object({ marketplace_id: t.String() }),
  getReturnPoliciesQuery: t.Object({ filter: t.Optional(t.String()) }),
} as const

export type MarketplaceModel = {
  [k in keyof typeof MarketplaceModel]: UnwrapSchema<(typeof MarketplaceModel)[k]>
}
