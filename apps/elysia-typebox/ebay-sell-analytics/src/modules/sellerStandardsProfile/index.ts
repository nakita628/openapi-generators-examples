import { Elysia, t } from 'elysia'
import {
  BenchmarkMetadataSchema,
  CycleSchema,
  DistributionSchema,
  FindSellerStandardsProfilesResponseSchema,
  MetricSchema,
  MetricBenchmarkSchema,
  MetricDistributionSchema,
  StandardsProfileSchema,
} from '../../components/schemas'
import { SellerStandardsProfileModel } from './model'

export const sellerStandardsProfile = new Elysia()
  .model({
    BenchmarkMetadata: BenchmarkMetadataSchema,
    Cycle: CycleSchema,
    Distribution: DistributionSchema,
    FindSellerStandardsProfilesResponse: FindSellerStandardsProfilesResponseSchema,
    Metric: MetricSchema,
    MetricBenchmark: MetricBenchmarkSchema,
    MetricDistribution: MetricDistributionSchema,
    StandardsProfile: StandardsProfileSchema,
  })
  .get('/seller_standards_profile', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FindSellerStandardsProfilesResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['seller_standards_profile'],
      description:
        "This call retrieves all the standards profiles for the associated seller. A standards profile is a set of eBay seller metrics and the seller's associated compliance values (either TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD). A seller's multiple profiles are distinguished by two criteria, a &quot;program&quot; and a &quot;cycle.&quot; A profile's program is one of three regions where the seller may have done business, or PROGRAM_GLOBAL to indicate all marketplaces where the seller has done business. The cycle value specifies whether the standards compliance values were determined at the last official eBay evaluation or at the time of the request.",
      operationId: 'findSellerStandardsProfiles',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    },
  })
  .get('/seller_standards_profile/:program/:cycle', ({ params }) => { throw new Error('Not implemented') }, {
    params: SellerStandardsProfileModel.getSellerStandardsProfileParams,
    response: {
      200: 'StandardsProfile',
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['seller_standards_profile'],
      description:
        "This call retrieves a single standards profile for the associated seller. A standards profile is a set of eBay seller metrics and the seller's associated compliance values (either TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD). A seller can have multiple profiles distinguished by two criteria, a &quot;program&quot; and a &quot;cycle.&quot; A profile's program is one of three regions where the seller may have done business, or PROGRAM_GLOBAL to indicate all marketplaces where the seller has done business. The cycle value specifies whether the standards compliance values were determined at the last official eBay evaluation (CURRENT) or at the time of the request (PROJECTED). Both cycle and a program values are required URI parameters for this method.",
      operationId: 'getSellerStandardsProfile',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    },
  })
