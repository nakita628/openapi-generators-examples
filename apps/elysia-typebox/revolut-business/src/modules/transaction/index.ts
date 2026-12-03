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
} from '../../components/schemas'
import { TransactionModel } from './model'

export const transaction = new Elysia()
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
  })
  .get('/transaction/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TransactionModel.getTransactionParams,
    query: TransactionModel.getTransactionQuery,
    headers: TransactionModel.getTransactionHeaders,
    response: { 200: 'Transaction', default: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Retrieve a transaction',
      description:
        "Retrieve the details of a specific transaction by the transaction's ID.\nThe details can include, for example, cardholder details for card payments.\n\n:::tip [Retrieve by request_id instead]\nAlternatively, you can retrieve a transaction by the **request ID** that was provided for this transaction at the time of its creation, for example, when you [created a payment](https://developer.revolut.com/docs/api/business#create-payment).\n\nTo do that, use the `GET /transactions` endpoint to [retrieve a list of transactions](https://developer.revolut.com/docs/api/business#get-transactions) and provide the `request_id` and appropriate `from`/`to` values as filters.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getTransaction',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
