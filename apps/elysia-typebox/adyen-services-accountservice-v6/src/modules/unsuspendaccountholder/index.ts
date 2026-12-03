import { Elysia } from 'elysia'
import {
  AccountEventSchema,
  AccountHolderStatusSchema,
  AccountPayoutStateSchema,
  AccountProcessingStateSchema,
  AmountSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
  UnSuspendAccountHolderRequestSchema,
  UnSuspendAccountHolderResponseSchema,
} from '../../components/schemas'
import { UnsuspendaccountholderModel } from './model'

export const unsuspendaccountholder = new Elysia()
  .model({
    AccountEvent: AccountEventSchema,
    AccountHolderStatus: AccountHolderStatusSchema,
    AccountPayoutState: AccountPayoutStateSchema,
    AccountProcessingState: AccountProcessingStateSchema,
    Amount: AmountSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
    UnSuspendAccountHolderRequest: UnSuspendAccountHolderRequestSchema,
    UnSuspendAccountHolderResponse: UnSuspendAccountHolderResponseSchema,
  })
  .post('/unSuspendAccountHolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnSuspendAccountHolderRequest',
    response: {
      200: 'UnSuspendAccountHolderResponse',
      202: 'UnSuspendAccountHolderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Account holders'],
      summary: 'Unsuspend an account holder',
      description:
        'Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) from **Suspended** to **Inactive**. \nAccount holders can have a **Suspended** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status) if you suspend them through the [`/suspendAccountHolder`](https://docs.adyen.com/api-explorer/#/Account/v5/post/suspendAccountHolder) endpoint or if a verification deadline expires.\n\nYou can only unsuspend account holders if they do not have verification checks with a **FAILED** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status).',
      operationId: 'post-unSuspendAccountHolder',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
