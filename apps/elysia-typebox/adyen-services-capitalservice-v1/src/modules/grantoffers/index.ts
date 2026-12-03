import { Elysia } from 'elysia'
import {
  AmountSchema,
  DefaultErrorResponseEntitySchema,
  GrantOfferSchema,
  GrantOfferFeeSchema,
  GrantOffersSchema,
  InvalidFieldSchema,
  RepaymentSchema,
  RepaymentTermSchema,
  ThresholdRepaymentSchema,
} from '../../components/schemas'
import { GrantoffersModel } from './model'

export const grantoffers = new Elysia()
  .model({
    Amount: AmountSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    GrantOffer: GrantOfferSchema,
    GrantOfferFee: GrantOfferFeeSchema,
    GrantOffers: GrantOffersSchema,
    InvalidField: InvalidFieldSchema,
    Repayment: RepaymentSchema,
    RepaymentTerm: RepaymentTermSchema,
    ThresholdRepayment: ThresholdRepaymentSchema,
  })
  .get('/grantOffers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GrantoffersModel.getGrantOffersQuery,
    response: {
      200: 'GrantOffers',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grant offers'],
      summary: 'Get all available static offers',
      description:
        'Returns a list of all [static offers](https://docs.adyen.com/capital/get-grant-offers/static-offers) available for `accountHolderId` specified as a query parameter. This also includes static offers created for financing amounts that the user selected from [dynamic offers](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/).',
      operationId: 'get-grantOffers',
    },
  })
  .get('/grantOffers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantoffersModel.getGrantOffersIdParams,
    response: {
      200: 'GrantOffer',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grant offers'],
      summary: 'Get the details of a static offer',
      description: 'Returns the details of the specified static offer.',
      operationId: 'get-grantOffers-id',
    },
  })
