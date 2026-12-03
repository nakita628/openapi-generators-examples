import { Elysia } from 'elysia'
import {
  ActionSchema,
  AmountSchema,
  BalanceSchema,
  BankAccountIdentificationSchema,
  DefaultErrorResponseEntitySchema,
  DisbursementSchema,
  DisbursementInfoUpdateSchema,
  DisbursementRepaymentSchema,
  DisbursementRepaymentInfoUpdateSchema,
  DisbursementsSchema,
  FeeSchema,
  FundsCollectionSchema,
  FundsCollectionTypeSchema,
  GrantSchema,
  GrantCounterpartySchema,
  GrantInfoSchema,
  GrantInfoCounterpartySchema,
  GrantsSchema,
  InvalidFieldSchema,
  StatusSchema,
} from '../../components/schemas'
import { GrantsModel } from './model'

export const grants = new Elysia()
  .model({
    Action: ActionSchema,
    Amount: AmountSchema,
    Balance: BalanceSchema,
    BankAccountIdentification: BankAccountIdentificationSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    Disbursement: DisbursementSchema,
    DisbursementInfoUpdate: DisbursementInfoUpdateSchema,
    DisbursementRepayment: DisbursementRepaymentSchema,
    DisbursementRepaymentInfoUpdate: DisbursementRepaymentInfoUpdateSchema,
    Disbursements: DisbursementsSchema,
    Fee: FeeSchema,
    FundsCollection: FundsCollectionSchema,
    FundsCollectionType: FundsCollectionTypeSchema,
    Grant: GrantSchema,
    GrantCounterparty: GrantCounterpartySchema,
    GrantInfo: GrantInfoSchema,
    GrantInfoCounterparty: GrantInfoCounterpartySchema,
    Grants: GrantsSchema,
    InvalidField: InvalidFieldSchema,
    Status: StatusSchema,
  })
  .get('/grants', ({ query }) => { throw new Error('Not implemented') }, {
    query: GrantsModel.getGrantsQuery,
    response: {
      200: 'Grants',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grants'],
      summary: 'Get all the grants of an account holder',
      description: 'Returns a list of all the grants of a specific account holder.',
      operationId: 'get-grants',
    },
  })
  .post('/grants', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GrantInfo',
    response: { 200: 'Grant', 422: 'DefaultErrorResponseEntity' },
    detail: {
      tags: ['Grants'],
      summary: 'Make a request for a grant',
      description: 'Make a request for a grant on behalf of an account holder.',
      operationId: 'post-grants',
    },
  })
  .get('/grants/:grantId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantsModel.getGrantsGrantIdParams,
    response: {
      200: 'Grant',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grants'],
      summary: 'Get the details of a grant',
      description: 'Returns the details of the specified grant.',
      operationId: 'get-grants-grantId',
    },
  })
  .get('/grants/:grantId/disbursements', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantsModel.getGrantsGrantIdDisbursementsParams,
    response: {
      200: 'Disbursements',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grants'],
      summary: 'Get all the disbursements of a grant',
      description: 'Returns the disbursements of a specified grant.',
      operationId: 'get-grants-grantId-disbursements',
    },
  })
  .get('/grants/:grantId/disbursements/:disbursementId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantsModel.getGrantsGrantIdDisbursementsDisbursementIdParams,
    response: {
      200: 'Disbursement',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grants'],
      summary: 'Get disbursement details',
      description: 'Returns the details of a disbursement specified in the path.',
      operationId: 'get-grants-grantId-disbursements-disbursementId',
    },
  })
  .patch('/grants/:grantId/disbursements/:disbursementId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GrantsModel.patchGrantsGrantIdDisbursementsDisbursementIdParams,
    body: 'DisbursementInfoUpdate',
    response: {
      200: 'Disbursement',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grants'],
      summary: 'Update the repayment configuration of a disbursement',
      description:
        "Update the percentage of your user's net income that is deducted for repaying the grant.",
      operationId: 'patch-grants-grantId-disbursements-disbursementId',
    },
  })
