import { Elysia } from 'elysia'
import {
  AccountEventSchema,
  AccountHolderStatusSchema,
  AccountPayoutStateSchema,
  AccountProcessingStateSchema,
  AmountSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetAccountHolderStatusResponseSchema,
  ServiceErrorSchema,
  UpdateAccountHolderStateRequestSchema,
} from '../../components/schemas'
import { UpdateaccountholderstateModel } from './model'

export const updateaccountholderstate = new Elysia()
  .model({
    AccountEvent: AccountEventSchema,
    AccountHolderStatus: AccountHolderStatusSchema,
    AccountPayoutState: AccountPayoutStateSchema,
    AccountProcessingState: AccountProcessingStateSchema,
    Amount: AmountSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetAccountHolderStatusResponse: GetAccountHolderStatusResponseSchema,
    ServiceError: ServiceErrorSchema,
    UpdateAccountHolderStateRequest: UpdateAccountHolderStateRequestSchema,
  })
  .post('/updateAccountHolderState', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateAccountHolderStateRequest',
    response: {
      200: 'GetAccountHolderStatusResponse',
      202: 'GetAccountHolderStatusResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Account holders'],
      summary: 'Update payout or processing state',
      description: 'Disables or enables the processing or payout state of an account holder.',
      operationId: 'post-updateAccountHolderState',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
