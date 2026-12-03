import { Elysia } from 'elysia'
import {
  AccountDetailsSchema,
  AccountDetailsUpdateSchema,
  AccountIdSchema,
  ApiErrorSchema,
  EmailSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    AccountDetails: AccountDetailsSchema,
    AccountDetailsUpdate: AccountDetailsUpdateSchema,
    AccountId: AccountIdSchema,
    ApiError: ApiErrorSchema,
    Email: EmailSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
  })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: AccountModel.getAccountResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get account',
      description: "Returns the business identity of the account that you're authenticated as.",
      operationId: 'get-account',
    },
  })
  .patch('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountDetailsUpdate',
    response: { 200: AccountModel.patchAccountResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Update account',
      description:
        "Updates the business identity of the account that you're authenticated as.\n\nSend only the fields that you want to change. Fields that you omit keep their current value.\n\n`email` is the only field that you can change. `legal_name`, `display_name`, and `website` appear\non legal and compliance documents, so only Paddle can change them. To change them, contact Paddle support.\n\nReturns an `account_email_conflict` error if the email address is already in use by another account.\n\nIf successful, your response includes a copy of the updated account entity.",
      operationId: 'patch-account',
    },
  })
