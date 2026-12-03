import { Hono } from 'hono'
import {
  getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesHandler,
  getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesHandler,
  getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsHandler,
  getMarketplaceMarketplaceIdGetItemConditionPoliciesHandler,
  getMarketplaceMarketplaceIdGetListingStructurePoliciesHandler,
  getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesHandler,
  getMarketplaceMarketplaceIdGetReturnPoliciesHandler,
} from '../routes'

export const marketplaceHandler = new Hono()
  .get(
    '/marketplace/:marketplace_id/get_automotive_parts_compatibility_policies',
    getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketplace/:marketplace_id/get_extended_producer_responsibility_policies',
    getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketplace/:marketplace_id/get_hazardous_materials_labels',
    getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketplace/:marketplace_id/get_item_condition_policies',
    getMarketplaceMarketplaceIdGetItemConditionPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketplace/:marketplace_id/get_listing_structure_policies',
    getMarketplaceMarketplaceIdGetListingStructurePoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketplace/:marketplace_id/get_negotiated_price_policies',
    getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketplace/:marketplace_id/get_return_policies',
    getMarketplaceMarketplaceIdGetReturnPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
