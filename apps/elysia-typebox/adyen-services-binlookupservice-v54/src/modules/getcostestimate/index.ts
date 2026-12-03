import { Elysia } from 'elysia'
import {
  AmountSchema,
  CardBinSchema,
  CostEstimateAssumptionsSchema,
  CostEstimateRequestSchema,
  CostEstimateResponseSchema,
  MerchantDetailsSchema,
  RecurringSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { GetcostestimateModel } from './model'

export const getcostestimate = new Elysia()
  .model({
    Amount: AmountSchema,
    CardBin: CardBinSchema,
    CostEstimateAssumptions: CostEstimateAssumptionsSchema,
    CostEstimateRequest: CostEstimateRequestSchema,
    CostEstimateResponse: CostEstimateResponseSchema,
    MerchantDetails: MerchantDetailsSchema,
    Recurring: RecurringSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/getCostEstimate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CostEstimateRequest',
    response: {
      200: 'CostEstimateResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get a fees cost estimate',
      description:
        '>This API is available only for merchants operating in Australia, the EU, and the UK.\n\nUse the Adyen Cost Estimation API to pre-calculate interchange and scheme fee costs. Knowing these costs prior actual payment authorisation gives you an opportunity to charge those costs to the cardholder, if necessary.\n\nTo retrieve this information, make the call to the `/getCostEstimate` endpoint. The response to this call contains the amount of the interchange and scheme fees charged by the network for this transaction, and also which surcharging policy is possible (based on current regulations).\n\n> Since not all information is known in advance (for example, if the cardholder will successfully authenticate via 3D Secure or if you also plan to provide additional Level 2/3 data), the returned amounts are based on a set of assumption criteria you define in the `assumptions` parameter.',
      operationId: 'post-getCostEstimate',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
