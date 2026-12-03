import { Elysia } from 'elysia'
import {
  AmountSchema,
  CalculateGrantOfferRequestSchema,
  CalculatedGrantOfferSchema,
  CreateGrantOfferRequestSchema,
  DefaultErrorResponseEntitySchema,
  DynamicOfferSchema,
  DynamicOfferRepaymentSchema,
  FinancingTypeSchema,
  GetDynamicOffersResponseSchema,
  GrantOfferSchema,
  GrantOfferFeeSchema,
  InvalidFieldSchema,
  RepaymentSchema,
  RepaymentTermSchema,
  ThresholdRepaymentSchema,
} from '../../components/schemas'
import { DynamicoffersModel } from './model'

export const dynamicoffers = new Elysia()
  .model({
    Amount: AmountSchema,
    CalculateGrantOfferRequest: CalculateGrantOfferRequestSchema,
    CalculatedGrantOffer: CalculatedGrantOfferSchema,
    CreateGrantOfferRequest: CreateGrantOfferRequestSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    DynamicOffer: DynamicOfferSchema,
    DynamicOfferRepayment: DynamicOfferRepaymentSchema,
    FinancingType: FinancingTypeSchema,
    GetDynamicOffersResponse: GetDynamicOffersResponseSchema,
    GrantOffer: GrantOfferSchema,
    GrantOfferFee: GrantOfferFeeSchema,
    InvalidField: InvalidFieldSchema,
    Repayment: RepaymentSchema,
    RepaymentTerm: RepaymentTermSchema,
    ThresholdRepayment: ThresholdRepaymentSchema,
  })
  .get('/dynamicOffers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DynamicoffersModel.getDynamicOffersQuery,
    response: { 200: 'GetDynamicOffersResponse', 422: 'DefaultErrorResponseEntity' },
    detail: {
      tags: ['Dynamic offers'],
      summary: 'Get all available dynamic offers',
      description:
        'Returns a list of all [dynamic offers](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/) available for `accountHolderId` specified as a query parameter.',
      operationId: 'get-dynamicOffers',
    },
  })
  .post('/dynamicOffers/:id/calculate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DynamicoffersModel.postDynamicOffersIdCalculateParams,
    body: 'CalculateGrantOfferRequest',
    response: { 200: 'CalculatedGrantOffer', 422: 'DefaultErrorResponseEntity' },
    detail: {
      tags: ['Dynamic offers'],
      summary: 'Calculate a preliminary offer for a selected financing amount',
      description:
        'Calculates a preliminary offer for the financing amount that the user selected from a [dynamic offer](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/). The preliminary offer is for informational purposes only and cannot be used to initiate a grant.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 120 requests per minute.\n\n- Test environments: 120 requests per minute.\n\n',
      operationId: 'post-dynamicOffers-id-calculate',
    },
  })
  .post('/dynamicOffers/:id/grantOffer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DynamicoffersModel.postDynamicOffersIdGrantOfferParams,
    body: 'CreateGrantOfferRequest',
    response: { 200: 'GrantOffer', 422: 'DefaultErrorResponseEntity' },
    detail: {
      tags: ['Dynamic offers'],
      summary: 'Create a static offer for a selected financing amount',
      description:
        'Creates a static offer for the financing amount that the user selected from the [dynamic offer](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 30 requests per minute.\n\n- Test environments: 30 requests per minute.\n\n',
      operationId: 'post-dynamicOffers-id-grantOffer',
    },
  })
