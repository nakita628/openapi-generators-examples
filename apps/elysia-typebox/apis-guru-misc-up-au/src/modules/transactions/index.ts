import { Elysia, t } from 'elysia'
import {
  CashbackObjectSchema,
  CategoryInputResourceIdentifierSchema,
  GetTransactionResponseSchema,
  HoldInfoObjectSchema,
  ListTransactionsResponseSchema,
  MoneyObjectSchema,
  RoundUpObjectSchema,
  TagInputResourceIdentifierSchema,
  TransactionResourceSchema,
  TransactionStatusEnumSchema,
  UpdateTransactionCategoryRequestSchema,
  UpdateTransactionTagsRequestSchema,
} from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .model({
    CashbackObject: CashbackObjectSchema,
    CategoryInputResourceIdentifier: CategoryInputResourceIdentifierSchema,
    GetTransactionResponse: GetTransactionResponseSchema,
    HoldInfoObject: HoldInfoObjectSchema,
    ListTransactionsResponse: ListTransactionsResponseSchema,
    MoneyObject: MoneyObjectSchema,
    RoundUpObject: RoundUpObjectSchema,
    TagInputResourceIdentifier: TagInputResourceIdentifierSchema,
    TransactionResource: TransactionResourceSchema,
    TransactionStatusEnum: TransactionStatusEnumSchema,
    UpdateTransactionCategoryRequest: UpdateTransactionCategoryRequestSchema,
    UpdateTransactionTagsRequest: UpdateTransactionTagsRequestSchema,
  })
  .get('/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.getTransactionsQuery,
    response: { 200: 'ListTransactionsResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions',
      description:
        'Retrieve a list of all transactions across all accounts for the currently\nauthenticated user. The returned list is [paginated](#pagination) and can\nbe scrolled by following the `next` and `prev` links where present. To\nnarrow the results to a specific date range pass one or both of\n`filter[since]` and `filter[until]` in the query string. These filter\nparameters **should not** be used for pagination. Results are ordered\nnewest first to oldest last.\n',
      operationId: 'getTransactions',
    },
  })
  .get('/transactions/:transactionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.getTransactionsByTransactionIdParams,
    response: { 200: 'GetTransactionResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Retrieve transaction',
      description: 'Retrieve a specific transaction by providing its unique identifier.\n',
      operationId: 'getTransactionsByTransactionId',
    },
  })
  .patch('/transactions/:transactionId/relationships/category', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.patchTransactionsByTransactionIdRelationshipsCategoryParams,
    body: 'UpdateTransactionCategoryRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Categories'],
      summary: 'Categorize transaction',
      description:
        'Updates the category associated with a transaction. Only transactions\nfor which `isCategorizable` is set to true support this operation. The\n`id` is taken from the list exposed on `/categories` and cannot be one of\nthe top-level (parent) categories. To de-categorize a transaction, set\nthe entire `data` key to `null`. An HTTP `204` is returned on success.\nThe associated category, along with its request URL is also exposed via\nthe `category` relationship on the transaction resource returned from\n`/transactions/{id}`.\n',
      operationId: 'patchTransactionsByTransactionIdRelationshipsCategory',
    },
  })
  .post('/transactions/:transactionId/relationships/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.postTransactionsByTransactionIdRelationshipsTagsParams,
    body: 'UpdateTransactionTagsRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Add tags to transaction',
      description:
        'Associates one or more tags with a specific transaction. No more than 6\ntags may be present on any single transaction. Duplicate tags are\nsilently ignored. An HTTP `204` is returned on success. The associated\ntags, along with this request URL, are also exposed via the `tags`\nrelationship on the transaction resource returned from\n`/transactions/{id}`.\n',
      operationId: 'postTransactionsByTransactionIdRelationshipsTags',
    },
  })
  .delete('/transactions/:transactionId/relationships/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.deleteTransactionsByTransactionIdRelationshipsTagsParams,
    body: 'UpdateTransactionTagsRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Remove tags from transaction',
      description:
        'Disassociates one or more tags from a specific transaction. Tags that are\nnot associated are silently ignored. An HTTP `204` is returned on\nsuccess. The associated tags, along with this request URL, are also\nexposed via the `tags` relationship on the transaction resource returned\nfrom `/transactions/{id}`.\n',
      operationId: 'deleteTransactionsByTransactionIdRelationshipsTags',
    },
  })
