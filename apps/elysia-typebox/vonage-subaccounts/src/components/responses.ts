import { t } from 'elysia'
import { UnprovisionedErrorResponseSchema } from './schemas'

export const AccountIdNotFoundErrorResponseSchema = t.Object(
  {
    detail: t.String({ example: "API key 'acc6111f' does not exist, or you do not have access" }),
    instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid API Key' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors#invalid-api-key' }),
  },
  { description: 'Invalid API Key' },
)

export const ForbiddenErrorResponseSchema = UnprovisionedErrorResponseSchema

export const InternalErrorResponseSchema = t.Object({
  detail: t.String({ example: 'An internal error occurred. Please try again shortly' }),
  instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
  title: t.String({ example: 'Internal Error' }),
  type: t.String({ example: 'https://developer.nexmo.com/api-errors#internal-error' }),
})

export const NumberTransferConflictResponseResponseSchema = t.Object({
  detail: t.String({
    example:
      'Could not transfer number {number} from account {from} to {to} - ShortCode is already owned by requesting account',
  }),
  instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
  title: t.String({ example: 'Transfer Conflict' }),
  type: t.String({
    example: 'https://developer.nexmo.com/api-errors/subaccounts#transfer-conflict',
  }),
})

export const UnauthorizedErrorResponseSchema = t.Object({
  detail: t.String({ example: 'You did not provide correct credentials' }),
  instance: t.String({ example: '798b8f199c45014ab7b08bfe9cc1c12c' }),
  title: t.String({ example: 'Invalid credentials supplied' }),
  type: t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' }),
})

export const UnprocessableEntityErrorResponseSchema = t.Object({
  detail: t.String({ example: 'The request failed due to validation errors' }),
  instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
  invalid_parameters: t.Array(
    t.Object({
      name: t.Optional(t.String({ example: 'use_primary_account_balance' })),
      reason: t.Optional(t.String({ example: "Should be either 'true' or 'false'" })),
    }),
  ),
  title: t.String({ example: 'Bad Request' }),
  type: t.String({ example: 'https://developer.nexmo.com/api-errors/subaccounts#validation' }),
})
