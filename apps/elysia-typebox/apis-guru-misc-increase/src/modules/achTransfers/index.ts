import { Elysia } from 'elysia'
import {
  AchTransferSchema,
  AchTransferListSchema,
  CreateAnAchTransferParametersSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AchTransfersModel } from './model'

export const achTransfers = new Elysia()
  .model({
    AchTransfer: AchTransferSchema,
    AchTransferList: AchTransferListSchema,
    CreateAnAchTransferParameters: CreateAnAchTransferParametersSchema,
    Error: ErrorSchema,
  })
  .get('/ach_transfers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AchTransfersModel.list_ach_transfersQuery,
    response: { 200: 'AchTransferList', default: 'Error' },
    detail: { tags: [], summary: 'List ACH Transfers', operationId: 'list_ach_transfers' },
  })
  .post('/ach_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnAchTransferParameters',
    response: { 200: 'AchTransfer', default: 'Error' },
    detail: { tags: [], summary: 'Create an ACH Transfer', operationId: 'create_an_ach_transfer' },
  })
  .get('/ach_transfers/:ach_transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AchTransfersModel.retrieve_an_ach_transferParams,
    response: { 200: 'AchTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an ACH Transfer',
      operationId: 'retrieve_an_ach_transfer',
    },
  })
  .post('/ach_transfers/:ach_transfer_id/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: AchTransfersModel.approve_an_ach_transferParams,
    response: { 200: 'AchTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Approve an ACH Transfer',
      description: 'Approves an ACH Transfer in a pending_approval state.',
      operationId: 'approve_an_ach_transfer',
    },
  })
  .post('/ach_transfers/:ach_transfer_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: AchTransfersModel.cancel_a_pending_ach_transferParams,
    response: { 200: 'AchTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Cancel a pending ACH Transfer',
      description: 'Cancels an ACH Transfer in a pending_approval state.',
      operationId: 'cancel_a_pending_ach_transfer',
    },
  })
