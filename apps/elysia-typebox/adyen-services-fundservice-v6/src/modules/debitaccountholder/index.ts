import { Elysia } from 'elysia'
import {
  AmountSchema,
  DebitAccountHolderRequestSchema,
  DebitAccountHolderResponseSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
  SplitSchema,
  SplitAmountSchema,
} from '../../components/schemas'
import { DebitaccountholderModel } from './model'

export const debitaccountholder = new Elysia()
  .model({
    Amount: AmountSchema,
    DebitAccountHolderRequest: DebitAccountHolderRequestSchema,
    DebitAccountHolderResponse: DebitAccountHolderResponseSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
  })
  .post('/debitAccountHolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DebitAccountHolderRequest',
    response: {
      200: 'DebitAccountHolderResponse',
      202: 'DebitAccountHolderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Send a direct debit request',
      description:
        "Sends a direct debit request to an account holder's bank account. If the direct debit is successful, the funds are settled in the accounts specified in the split instructions. Adyen sends the result of the direct debit in a [`DIRECT_DEBIT_INITIATED`](https://docs.adyen.com/api-explorer/#/NotificationService/latest/post/DIRECT_DEBIT_INITIATED) notification webhook.\n\n To learn more about direct debits, see [Top up accounts](https://docs.adyen.com/classic-platforms/top-up-accounts).",
      operationId: 'post-debitAccountHolder',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
