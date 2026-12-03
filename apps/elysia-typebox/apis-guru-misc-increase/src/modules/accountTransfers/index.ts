import { Elysia } from 'elysia'
import {
  AccountTransferSchema,
  AccountTransferListSchema,
  CreateAnAccountTransferParametersSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AccountTransfersModel } from './model'

export const accountTransfers = new Elysia()
  .model({
    AccountTransfer: AccountTransferSchema,
    AccountTransferList: AccountTransferListSchema,
    CreateAnAccountTransferParameters: CreateAnAccountTransferParametersSchema,
    Error: ErrorSchema,
  })
  .get('/account_transfers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountTransfersModel.list_account_transfersQuery,
    response: { 200: 'AccountTransferList', default: 'Error' },
    detail: { tags: [], summary: 'List Account Transfers', operationId: 'list_account_transfers' },
  })
  .post('/account_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnAccountTransferParameters',
    response: { 200: 'AccountTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create an Account Transfer',
      operationId: 'create_an_account_transfer',
    },
  })
  .get('/account_transfers/:account_transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountTransfersModel.retrieve_an_account_transferParams,
    response: { 200: 'AccountTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an Account Transfer',
      operationId: 'retrieve_an_account_transfer',
    },
  })
  .post('/account_transfers/:account_transfer_id/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountTransfersModel.approve_an_account_transferParams,
    response: { 200: 'AccountTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Approve an Account Transfer',
      operationId: 'approve_an_account_transfer',
    },
  })
  .post('/account_transfers/:account_transfer_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountTransfersModel.cancel_an_account_transferParams,
    response: { 200: 'AccountTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Cancel an Account Transfer',
      operationId: 'cancel_an_account_transfer',
    },
  })
