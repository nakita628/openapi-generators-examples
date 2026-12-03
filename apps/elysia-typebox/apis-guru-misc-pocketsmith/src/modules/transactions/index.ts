import { Elysia, t } from 'elysia'
import {
  AttachmentSchema,
  CategorySchema,
  ErrorSchema,
  InstitutionSchema,
  TransactionSchema,
  TransactionAccountSchema,
} from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    Category: CategorySchema,
    Error: ErrorSchema,
    Institution: InstitutionSchema,
    Transaction: TransactionSchema,
    TransactionAccount: TransactionAccountSchema,
  })
  .get('/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.getTransactionsByTransaction_idParams,
    response: { 200: 'Transaction', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Get a transaction',
      description: 'Gets a transaction by its ID.',
      operationId: 'getTransactionsByTransaction_id',
    },
  })
  .put('/transactions/:transaction_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.putTransactionsByTransaction_idParams,
    body: TransactionsModel.putTransactionsByTransaction_idBody,
    response: { 200: 'Transaction', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Update a transaction',
      description: 'Updates a transaction by its ID.',
      operationId: 'putTransactionsByTransaction_id',
    },
  })
  .delete('/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.deleteTransactionsByTransaction_idParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Delete transaction',
      description: 'Deletes a transaction and all its data by ID.',
      operationId: 'deleteTransactionsByTransaction_id',
    },
  })
  .get('/transactions/:transaction_id/attachments', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.getTransactionsByTransaction_idAttachmentsParams,
    response: {
      200: TransactionsModel.getTransactionsByTransaction_idAttachmentsResponse200,
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'List attachments in transaction',
      description: 'Lists attachments belonging to a transaction by their ID.',
      operationId: 'getTransactionsByTransaction_idAttachments',
    },
  })
  .post('/transactions/:transaction_id/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.postTransactionsByTransaction_idAttachmentsParams,
    body: TransactionsModel.postTransactionsByTransaction_idAttachmentsBody,
    response: { 201: 'Attachment', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Attachments'],
      summary: 'Assigns attachment to transaction',
      description: 'Assigns an attachment to the transaction by their ID.',
      operationId: 'postTransactionsByTransaction_idAttachments',
    },
  })
  .delete('/transactions/:transaction_id/attachments/:attachment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.deleteTransactionsByTransaction_idAttachmentsByAttachment_idParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Attachments'],
      summary: 'Unassigns attachment in transaction',
      description:
        'Unassigns a particular attachment by its ID from the transaction ID. This does not delete the attachment, it only removes its association from the transaction.',
      operationId: 'deleteTransactionsByTransaction_idAttachmentsByAttachment_id',
    },
  })
