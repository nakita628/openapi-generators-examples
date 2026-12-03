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
  SuspendAccountHolderRequestSchema,
  SuspendAccountHolderResponseSchema,
} from '../../components/schemas'
import { SuspendaccountholderModel } from './model'

export const suspendaccountholder = new Elysia()
  .model({
    AccountEvent: AccountEventSchema,
    AccountHolderStatus: AccountHolderStatusSchema,
    AccountPayoutState: AccountPayoutStateSchema,
    AccountProcessingState: AccountProcessingStateSchema,
    Amount: AmountSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
    SuspendAccountHolderRequest: SuspendAccountHolderRequestSchema,
    SuspendAccountHolderResponse: SuspendAccountHolderResponseSchema,
  })
  .post('/suspendAccountHolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SuspendAccountHolderRequest',
    response: {
      200: 'SuspendAccountHolderResponse',
      202: 'SuspendAccountHolderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Account holders'],
      summary: 'Suspend an account holder',
      description:
        'Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) to **Suspended**.',
      operationId: 'post-suspendAccountHolder',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
