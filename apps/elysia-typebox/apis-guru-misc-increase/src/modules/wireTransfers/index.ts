import { Elysia } from 'elysia'
import {
  CreateAWireTransferParametersSchema,
  ErrorSchema,
  WireTransferSchema,
  WireTransferListSchema,
} from '../../components/schemas'
import { WireTransfersModel } from './model'

export const wireTransfers = new Elysia()
  .model({
    CreateAWireTransferParameters: CreateAWireTransferParametersSchema,
    Error: ErrorSchema,
    WireTransfer: WireTransferSchema,
    WireTransferList: WireTransferListSchema,
  })
  .get('/wire_transfers', ({ query }) => { throw new Error('Not implemented') }, {
    query: WireTransfersModel.list_wire_transfersQuery,
    response: { 200: 'WireTransferList', default: 'Error' },
    detail: { tags: [], summary: 'List Wire Transfers', operationId: 'list_wire_transfers' },
  })
  .post('/wire_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAWireTransferParameters',
    response: { 200: 'WireTransfer', default: 'Error' },
    detail: { tags: [], summary: 'Create a Wire Transfer', operationId: 'create_a_wire_transfer' },
  })
  .get('/wire_transfers/:wire_transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WireTransfersModel.retrieve_a_wire_transferParams,
    response: { 200: 'WireTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Wire Transfer',
      operationId: 'retrieve_a_wire_transfer',
    },
  })
  .post('/wire_transfers/:wire_transfer_id/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: WireTransfersModel.approve_a_wire_transferParams,
    response: { 200: 'WireTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Approve a Wire Transfer',
      operationId: 'approve_a_wire_transfer',
    },
  })
  .post('/wire_transfers/:wire_transfer_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: WireTransfersModel.cancel_a_pending_wire_transferParams,
    response: { 200: 'WireTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Cancel a pending Wire Transfer',
      operationId: 'cancel_a_pending_wire_transfer',
    },
  })
