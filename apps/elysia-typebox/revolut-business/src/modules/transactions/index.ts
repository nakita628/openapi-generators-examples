import { Elysia } from 'elysia'
import {
  CardReferenceSchema,
  CountryCodeMerchantSchema,
  CurrencySchema,
  ErrorSchema,
  TransactionSchema,
  TransactionCardSchema,
  TransactionCounterpartySchema,
  TransactionCounterpartyAccountTypeSchema,
  TransactionLegSchema,
  TransactionMerchantSchema,
  TransactionStateSchema,
  TransactionTypeSchema,
  TransactionsSchema,
} from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .model({
    CardReference: CardReferenceSchema,
    CountryCodeMerchant: CountryCodeMerchantSchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    Transaction: TransactionSchema,
    TransactionCard: TransactionCardSchema,
    TransactionCounterparty: TransactionCounterpartySchema,
    TransactionCounterpartyAccountType: TransactionCounterpartyAccountTypeSchema,
    TransactionLeg: TransactionLegSchema,
    TransactionMerchant: TransactionMerchantSchema,
    TransactionState: TransactionStateSchema,
    TransactionType: TransactionTypeSchema,
    Transactions: TransactionsSchema,
  })
  .get('/transactions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.getTransactionsQuery,
    headers: TransactionsModel.getTransactionsHeaders,
    response: { 200: 'Transactions', default: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Retrieve a list of transactions',
      description:
        "Retrieve the historical transactions based on the provided query criteria.\n\nThe transactions are sorted by the `created_at` date in reverse chronological order, and they're **paginated**. \nThe maximum number of transactions returned per page is specified by the `count` parameter. \nTo get the next page of results, make a new request and use the `created_at` date from the last item of the previous page as the value for the `to` parameter.\n\n:::note\nThe API returns a maximum of 1,000 transactions per request.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getTransactions',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
