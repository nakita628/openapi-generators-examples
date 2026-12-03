import { Elysia } from 'elysia'
import {
  CheckTransferSchema,
  CheckTransferListSchema,
  CreateACheckTransferParametersSchema,
  ErrorSchema,
} from '../../components/schemas'
import { CheckTransfersModel } from './model'

export const checkTransfers = new Elysia()
  .model({
    CheckTransfer: CheckTransferSchema,
    CheckTransferList: CheckTransferListSchema,
    CreateACheckTransferParameters: CreateACheckTransferParametersSchema,
    Error: ErrorSchema,
  })
  .get('/check_transfers', ({ query }) => { throw new Error('Not implemented') }, {
    query: CheckTransfersModel.list_check_transfersQuery,
    response: { 200: 'CheckTransferList', default: 'Error' },
    detail: { tags: [], summary: 'List Check Transfers', operationId: 'list_check_transfers' },
  })
  .post('/check_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateACheckTransferParameters',
    response: { 200: 'CheckTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create a Check Transfer',
      operationId: 'create_a_check_transfer',
    },
  })
  .get('/check_transfers/:check_transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckTransfersModel.retrieve_a_check_transferParams,
    response: { 200: 'CheckTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Check Transfer',
      operationId: 'retrieve_a_check_transfer',
    },
  })
  .post('/check_transfers/:check_transfer_id/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckTransfersModel.approve_a_check_transferParams,
    response: { 200: 'CheckTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Approve a Check Transfer',
      operationId: 'approve_a_check_transfer',
    },
  })
  .post('/check_transfers/:check_transfer_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckTransfersModel.cancel_a_pending_check_transferParams,
    response: { 200: 'CheckTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Cancel a pending Check Transfer',
      operationId: 'cancel_a_pending_check_transfer',
    },
  })
  .post('/check_transfers/:check_transfer_id/stop_payment', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckTransfersModel.request_a_stop_payment_on_a_check_transferParams,
    response: { 200: 'CheckTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Request a stop payment on a Check Transfer',
      operationId: 'request_a_stop_payment_on_a_check_transfer',
    },
  })
