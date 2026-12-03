import { Elysia } from 'elysia'
import {
  AccountEventSchema,
  AccountHolderStatusSchema,
  AccountPayoutStateSchema,
  AccountProcessingStateSchema,
  AmountSchema,
  CloseAccountHolderRequestSchema,
  CloseAccountHolderResponseSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { CloseaccountholderModel } from './model'

export const closeaccountholder = new Elysia()
  .model({
    AccountEvent: AccountEventSchema,
    AccountHolderStatus: AccountHolderStatusSchema,
    AccountPayoutState: AccountPayoutStateSchema,
    AccountProcessingState: AccountProcessingStateSchema,
    Amount: AmountSchema,
    CloseAccountHolderRequest: CloseAccountHolderRequestSchema,
    CloseAccountHolderResponse: CloseAccountHolderResponseSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/closeAccountHolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CloseAccountHolderRequest',
    response: {
      200: 'CloseAccountHolderResponse',
      202: 'CloseAccountHolderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Account holders'],
      summary: 'Close an account holder',
      description:
        "Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) to **Closed**. This state is final. If an account holder is closed, you can't process transactions, pay out funds, or reopen it. If payments are made to an account of an account holder with a **Closed** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status), the payments are sent to your liable account.",
      operationId: 'post-closeAccountHolder',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
