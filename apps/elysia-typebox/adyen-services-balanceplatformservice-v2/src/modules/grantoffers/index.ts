import { Elysia } from 'elysia'
import {
  AmountSchema,
  FeeSchema,
  GrantOfferSchema,
  GrantOffersSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  RepaymentSchema,
  RepaymentTermSchema,
  RestServiceErrorSchema,
  ThresholdRepaymentSchema,
} from '../../components/schemas'
import { GrantoffersModel } from './model'

export const grantoffers = new Elysia()
  .model({
    Amount: AmountSchema,
    Fee: FeeSchema,
    GrantOffer: GrantOfferSchema,
    GrantOffers: GrantOffersSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    Repayment: RepaymentSchema,
    RepaymentTerm: RepaymentTermSchema,
    RestServiceError: RestServiceErrorSchema,
    ThresholdRepayment: ThresholdRepaymentSchema,
  })
  .get('/grantOffers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GrantoffersModel.getGrantOffersQuery,
    response: {
      200: 'GrantOffers',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Grant offers'],
      summary: 'Get all available grant offers',
      description:
        'Returns a list of all [grant offers](https://docs.adyen.com/platforms/capital#grant-offers) available for `accountHolderId` specified as a query parameter.',
      operationId: 'get-grantOffers',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/grantOffers/:grantOfferId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantoffersModel.getGrantOffersGrantOfferIdParams,
    response: {
      200: 'GrantOffer',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Grant offers'],
      summary: 'Get a grant offer',
      description: 'Returns the details of a single grant offer.',
      operationId: 'get-grantOffers-grantOfferId',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
