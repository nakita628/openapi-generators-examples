import { Elysia, t } from 'elysia'
import {
  EeCreatePinRequestSchema,
  EeCreatePinResponseSchema,
  EeCreateTokenResponseSchema,
  EeOfferItemSchema,
  EeOffersRequestSchema,
  EeOffersResponseSchema,
  EePlanListItemSchema,
  EePlansSchema,
  EeValidatePinRequestSchema,
  EeValidatePinResponseSchema,
  ItvAssignMsisdnRequestSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { EeModel } from './model'

export const ee = new Elysia()
  .model({
    EeCreatePinRequest: EeCreatePinRequestSchema,
    EeCreatePinResponse: EeCreatePinResponseSchema,
    EeCreateTokenResponse: EeCreateTokenResponseSchema,
    EeOfferItem: EeOfferItemSchema,
    EeOffersRequest: EeOffersRequestSchema,
    EeOffersResponse: EeOffersResponseSchema,
    EePlanListItem: EePlanListItemSchema,
    EePlans: EePlansSchema,
    EeValidatePinRequest: EeValidatePinRequestSchema,
    EeValidatePinResponse: EeValidatePinResponseSchema,
    ItvAssignMsisdnRequest: ItvAssignMsisdnRequestSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/ee/msisdn', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EeModel.assignMsisdnQuery,
    body: 'ItvAssignMsisdnRequest',
    response: { 201: t.Void(), 401: t.Void(), 500: 'ServiceError' },
    detail: {
      tags: ['ee'],
      description: 'Assigns a msisdn to a profile on ITV side.',
      operationId: 'assignMsisdn',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/ee/offers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EeModel.getEligibleOffersQuery,
    body: 'EeOffersRequest',
    response: {
      200: 'EeOffersResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['ee'],
      description:
        'Returns eligible partner specific offers for the querying partner for an EE MSISDN.\nThis call is supposed to be called after we have MSISDN accired.\nThis call should be followed by POST /ee/msisdn.\n',
      operationId: 'getEligibleOffers',
    },
  })
  .put('/ee/pin', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EeModel.createPinRequestQuery,
    body: 'EeCreatePinRequest',
    response: {
      200: 'EeCreatePinResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['ee'],
      description:
        'Creates a PIN request that will send an SMS to the given msisdn.\nThis call is to validate MSISDN entered by a user not comming through EE network.\nThis call should be followed by POST ee/pin.\n',
      operationId: 'createPinRequest',
    },
  })
  .post('/ee/pin', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EeModel.validatePinRequestQuery,
    body: 'EeValidatePinRequest',
    response: {
      200: 'EeValidatePinResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['ee'],
      description:
        'Validate PIN request created by calling POST /ee/pin This call is to validate MSISDN entered by a user not comming through EE network. This call should be called after PUT /ee/pin. This call should be followed by POST /ee/offers.',
      operationId: 'validatePinRequest',
    },
  })
  .get('/ee/plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: EeModel.getEePlansQuery,
    response: {
      200: 'EePlans',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['ee'],
      description:
        'Returns all the plans available for EE flow including additional description data.',
      operationId: 'getEePlans',
    },
  })
  .get('/ee/plans/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EeModel.getPlanParams,
    query: EeModel.getPlanQuery,
    response: {
      200: 'EePlanListItem',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['ee'],
      description:
        'Returns the plan description for EE flow including additional description data.',
      operationId: 'getPlan',
    },
  })
  .get('/ee/token/create', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'EeCreateTokenResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['ee'],
      description:
        'Returns a token for later calls to EE API. TTL is one hour. Recommended is FE refreshes this token before each call.',
      operationId: 'createToken',
    },
  })
