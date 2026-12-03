import { Elysia } from 'elysia'
import {
  CheckDepositSchema,
  CheckDepositListSchema,
  CreateACheckDepositParametersSchema,
  ErrorSchema,
} from '../../components/schemas'
import { CheckDepositsModel } from './model'

export const checkDeposits = new Elysia()
  .model({
    CheckDeposit: CheckDepositSchema,
    CheckDepositList: CheckDepositListSchema,
    CreateACheckDepositParameters: CreateACheckDepositParametersSchema,
    Error: ErrorSchema,
  })
  .get('/check_deposits', ({ query }) => { throw new Error('Not implemented') }, {
    query: CheckDepositsModel.list_check_depositsQuery,
    response: { 200: 'CheckDepositList', default: 'Error' },
    detail: { tags: [], summary: 'List Check Deposits', operationId: 'list_check_deposits' },
  })
  .post('/check_deposits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateACheckDepositParameters',
    response: { 200: 'CheckDeposit', default: 'Error' },
    detail: { tags: [], summary: 'Create a Check Deposit', operationId: 'create_a_check_deposit' },
  })
  .get('/check_deposits/:check_deposit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckDepositsModel.retrieve_a_check_depositParams,
    response: { 200: 'CheckDeposit', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Check Deposit',
      operationId: 'retrieve_a_check_deposit',
    },
  })
