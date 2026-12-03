import { Elysia } from 'elysia'
import {
  AmountSchema,
  BankCategoryDataSchema,
  InternalCategoryDataSchema,
  InvalidFieldSchema,
  IssuedCardSchema,
  JSONObjectSchema,
  LinkSchema,
  LinksSchema,
  PaymentInstrumentSchema,
  PlatformPaymentSchema,
  RelayedAuthorisationDataSchema,
  ResourceReferenceSchema,
  RestServiceErrorSchema,
  ThreeDSecureSchema,
  TransactionSchema,
  TransactionSearchResponseSchema,
  TransferNotificationValidationFactSchema,
  TransferViewSchema,
} from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .model({
    Amount: AmountSchema,
    BankCategoryData: BankCategoryDataSchema,
    InternalCategoryData: InternalCategoryDataSchema,
    InvalidField: InvalidFieldSchema,
    IssuedCard: IssuedCardSchema,
    JSONObject: JSONObjectSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    PaymentInstrument: PaymentInstrumentSchema,
    PlatformPayment: PlatformPaymentSchema,
    RelayedAuthorisationData: RelayedAuthorisationDataSchema,
    ResourceReference: ResourceReferenceSchema,
    RestServiceError: RestServiceErrorSchema,
    ThreeDSecure: ThreeDSecureSchema,
    Transaction: TransactionSchema,
    TransactionSearchResponse: TransactionSearchResponseSchema,
    TransferNotificationValidationFact: TransferNotificationValidationFactSchema,
    TransferView: TransferViewSchema,
  })
  .get('/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.getTransactionsQuery,
    response: {
      200: 'TransactionSearchResponse',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Get all transactions',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns all the transactions related to a balance account, account holder, or balance platform.\n\nWhen making this request, you must include at least one of the following:\n- `balanceAccountId`\n- `accountHolderId`\n- `balancePlatform`.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next and previous pages when applicable. You can use the links to page through the results.\n\n',
      operationId: 'get-transactions',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.getTransactionsIdParams,
    response: {
      200: 'Transaction',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Get a transaction',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns a transaction.',
      operationId: 'get-transactions-id',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
