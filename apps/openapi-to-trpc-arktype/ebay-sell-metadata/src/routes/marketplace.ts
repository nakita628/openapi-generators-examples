import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutomotivePartsCompatibilityPolicyResponseSchema,
  ExtendedProducerResponsibilityPolicyResponseSchema,
  HazardousMaterialDetailsResponseSchema,
  ItemConditionPolicyResponseSchema,
  ListingStructurePolicyResponseSchema,
  NegotiatedPricePolicyResponseSchema,
  ReturnPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const marketplaceRouter = t.router({
  getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPolicies: t.procedure
    .input(type({ 'filter?': 'string', marketplace_id: 'string' }))
    .output(AutomotivePartsCompatibilityPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies: t.procedure
    .input(type({ 'filter?': 'string', marketplace_id: 'string' }))
    .output(ExtendedProducerResponsibilityPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetHazardousMaterialsLabels: t.procedure
    .input(type({ marketplace_id: 'string' }))
    .output(HazardousMaterialDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetItemConditionPolicies: t.procedure
    .input(type({ 'filter?': 'string', marketplace_id: 'string' }))
    .output(ItemConditionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetListingStructurePolicies: t.procedure
    .input(type({ 'filter?': 'string', marketplace_id: 'string' }))
    .output(ListingStructurePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetNegotiatedPricePolicies: t.procedure
    .input(type({ 'filter?': 'string', marketplace_id: 'string' }))
    .output(NegotiatedPricePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetReturnPolicies: t.procedure
    .input(type({ 'filter?': 'string', marketplace_id: 'string' }))
    .output(ReturnPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
