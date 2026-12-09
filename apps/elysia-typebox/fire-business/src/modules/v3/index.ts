import { Elysia } from 'elysia'
import {
  ApiErrorV3Schema,
  BatchItemDetailsSchema,
  CurrencySchema,
  DirectDebitDetailsSchema,
  FxTradeSchema,
  ProprietarySchemeDetailsSchema,
  RelatedCardSchema,
  RelatedPartySchema,
  RelatedPartyCardPaymentSchema,
  RelatedPartyExternalAccountSchema,
  RelatedPartyFireAccountSchema,
  RelatedPartyPayeeSchema,
  TransactionSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    ApiErrorV3: ApiErrorV3Schema,
    BatchItemDetails: BatchItemDetailsSchema,
    Currency: CurrencySchema,
    DirectDebitDetails: DirectDebitDetailsSchema,
    FxTrade: FxTradeSchema,
    ProprietarySchemeDetails: ProprietarySchemeDetailsSchema,
    RelatedCard: RelatedCardSchema,
    RelatedParty: RelatedPartySchema,
    RelatedPartyCardPayment: RelatedPartyCardPaymentSchema,
    RelatedPartyExternalAccount: RelatedPartyExternalAccountSchema,
    RelatedPartyFireAccount: RelatedPartyFireAccountSchema,
    RelatedPartyPayee: RelatedPartyPayeeSchema,
    Transaction: TransactionSchema,
  })
  .get('/v3/accounts/:ican/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getTransactionsByAccountIdv3Params,
    query: V3Model.getTransactionsByAccountIdv3Query,
    response: {
      200: V3Model.getTransactionsByAccountIdv3Response200,
      400: V3Model.getTransactionsByAccountIdv3Response400,
      401: V3Model.getTransactionsByAccountIdv3Response401,
      403: V3Model.getTransactionsByAccountIdv3Response403,
    },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions for an account',
      description:
        'This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.\n',
      operationId: 'getTransactionsByAccountIdv3',
    },
  })
