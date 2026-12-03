import { Elysia } from 'elysia'
import {
  AmountSchema,
  CapitalBalanceSchema,
  CapitalGrantSchema,
  CapitalGrantInfoSchema,
  CapitalGrantsSchema,
  FeeSchema,
  GrantCounterpartySchema,
  GrantInfoCounterpartySchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  RepaymentSchema,
  RepaymentTermSchema,
  RestServiceErrorSchema,
  ThresholdRepaymentSchema,
} from '../../components/schemas'
import { GrantsModel } from './model'

export const grants = new Elysia()
  .model({
    Amount: AmountSchema,
    CapitalBalance: CapitalBalanceSchema,
    CapitalGrant: CapitalGrantSchema,
    CapitalGrantInfo: CapitalGrantInfoSchema,
    CapitalGrants: CapitalGrantsSchema,
    Fee: FeeSchema,
    GrantCounterparty: GrantCounterpartySchema,
    GrantInfoCounterparty: GrantInfoCounterpartySchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    Repayment: RepaymentSchema,
    RepaymentTerm: RepaymentTermSchema,
    RestServiceError: RestServiceErrorSchema,
    ThresholdRepayment: ThresholdRepaymentSchema,
  })
  .get('/grants', ({ query }) => { throw new Error('Not implemented') }, {
    query: GrantsModel.getGrantsQuery,
    response: {
      200: 'CapitalGrants',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      404: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Capital'],
      summary: 'Get a capital account',
      description: 'Returns a list of grants with status and outstanding balances.',
      operationId: 'get-grants',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/grants', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GrantsModel.postGrantsHeaders,
    body: 'CapitalGrantInfo',
    response: {
      200: 'CapitalGrant',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      404: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Capital'],
      summary: 'Request a grant payout',
      description: 'Requests the payout of the selected grant offer.',
      operationId: 'post-grants',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/grants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantsModel.getGrantsIdParams,
    response: {
      200: 'CapitalGrant',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      404: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Capital'],
      summary: 'Get grant reference details',
      description: 'Returns the details of a capital account specified in the path.',
      operationId: 'get-grants-id',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
