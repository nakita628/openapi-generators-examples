import { Elysia, t } from 'elysia'
import { ErrorSchema, HrefSchema, TransferRequestSchema } from '../../components/schemas'
import { TransfersModel } from './model'

export const transfers = new Elysia()
  .model({ Error: ErrorSchema, Href: HrefSchema, TransferRequest: TransferRequestSchema })
  .get('/transfers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TransfersModel.findTransferRequestByIdParams,
    query: TransfersModel.findTransferRequestByIdQuery,
    response: { 200: 'TransferRequest', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TransferRequests'],
      summary: 'View a transfer request',
      description: 'Returns a single transfer request.',
      operationId: 'findTransferRequestById',
    },
  })
  .put('/transfers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransfersModel.acceptTransferRequestParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TransferRequests'],
      summary: 'Accept a transfer request',
      description: 'Accept a transfer request.',
      operationId: 'acceptTransferRequest',
    },
  })
  .delete('/transfers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransfersModel.declineTransferRequestParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TransferRequests'],
      summary: 'Decline a transfer request',
      description: 'Decline a transfer request.',
      operationId: 'declineTransferRequest',
    },
  })
