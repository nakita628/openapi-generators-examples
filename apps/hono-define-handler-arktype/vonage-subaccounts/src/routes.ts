import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InvalidNumberTransferErrorResponseSchema = type({
  detail: 'string',
  instance: 'string',
  title: 'string',
  type: 'string',
}).describe('Invalid Transfer')

export type InvalidNumberTransferErrorResponse =
  typeof InvalidNumberTransferErrorResponseSchema.infer

export const TransferBalanceResponseSchema = type({
  'amount?': type('number').describe('Balance transfer amount'),
  'balance_transfer_id?': type('string').describe('Unique balance transfer ID'),
  'created_at?': type('string').describe(
    'The date and time when the balance transfer was executed',
  ),
  'from?': type('string').describe('Account the balance is transferred from'),
  'reference?': type('string').describe('Reference for the balance transfer'),
  'to?': type('string').describe('Account the balance is transferred to'),
})

export type TransferBalanceResponse = typeof TransferBalanceResponseSchema.infer

export const ListBalanceTransfersResponseSchema = type({
  '_embedded?': type({ 'balance_transfers?': type(TransferBalanceResponseSchema).array() }),
})

export type ListBalanceTransfersResponse = typeof ListBalanceTransfersResponseSchema.infer

export const TransferCreditResponseSchema = type({
  'amount?': type('number').describe('Credit transfer amount'),
  'created_at?': type('string').describe('The date and time when the credit transfer was executed'),
  'credit_transfer_id?': type('string').describe('Unique credit transfer ID'),
  'from?': type('string').describe('Account the credit is transferred from'),
  'reference?': type('string').describe('Reference for the credit transfer'),
  'to?': type('string').describe('Account the credit is transferred to'),
})

export type TransferCreditResponse = typeof TransferCreditResponseSchema.infer

export const ListCreditTransfersResponseSchema = type({
  '_embedded?': type({ 'credit-transfers?': type(TransferCreditResponseSchema).array() }),
})

export type ListCreditTransfersResponse = typeof ListCreditTransfersResponseSchema.infer

export const ModifySubaccountRequestSchema = type({
  'name?': 'string',
  'suspended?': 'boolean',
  'use_primary_account_balance?': 'boolean',
})

export type ModifySubaccountRequest = typeof ModifySubaccountRequestSchema.infer

export const NewSubaccountRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'secret?': 'string',
  'use_primary_account_balance?': 'boolean',
})

export type NewSubaccountRequest = typeof NewSubaccountRequestSchema.infer

export const ShortcodeNotFoundSchema = type({
  detail: 'string',
  instance: 'string',
  title: 'string',
  type: 'string',
}).describe('Shortcode Not Found')

export type ShortcodeNotFound = typeof ShortcodeNotFoundSchema.infer

export const SubaccountResponseSchema = type({
  'api_key?': type('string').describe('Unique subaccount ID.'),
  'balance?': type('number').describe(
    'Balance of the subAccount. Value is null if balance is shared with primary account.',
  ),
  'created_at?': type('string').describe('Subaccount creation date and time.'),
  'credit_limit?': type('number').describe(
    'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
  ),
  'name?': type('string').describe('Name of the subaccount.'),
  'primary_account_api_key?': type('string').describe('Unique primary account ID.'),
  'suspended?': type('boolean').describe('Subaccount suspension status.'),
  'use_primary_account_balance?': type('boolean').describe(
    'Flag showing if balance is shared with primary account.',
  ),
})

export type SubaccountResponse = typeof SubaccountResponseSchema.infer

export const SubaccountCreateResponseSchema = type(
  type({ 'secret?': type('string').describe('API secret of the subaccount.') }),
).and(SubaccountResponseSchema)

export type SubaccountCreateResponse = typeof SubaccountCreateResponseSchema.infer

export const SubaccountsAllResponseSchema = type({
  '_embedded?': type({
    'primary_account?': SubaccountResponseSchema,
    'subaccounts?': type(SubaccountResponseSchema).array(),
  }),
})

export type SubaccountsAllResponse = typeof SubaccountsAllResponseSchema.infer

export const TransferBalanceOrCreditRequestSchema = type({
  amount: 'number',
  from: 'string',
  'reference?': 'string',
  to: 'string',
})

export type TransferBalanceOrCreditRequest = typeof TransferBalanceOrCreditRequestSchema.infer

export const TransferNumberRequestSchema = type({
  'country?': 'string',
  'from?': 'string',
  'number?': 'number',
  'to?': 'string',
})

export type TransferNumberRequest = typeof TransferNumberRequestSchema.infer

export const TransferNumberResponseSchema = type({
  'country?': type('string').describe(
    'The two character country code in ISO 3166-1 alpha-2 format',
  ),
  'from?': type('string').describe('Account the number is transferred from'),
  'number?': type('string').describe('Number transfered'),
  'to?': type('string').describe('Account the number is transferred to'),
})

export type TransferNumberResponse = typeof TransferNumberResponseSchema.infer

export const UnprovisionedErrorResponseSchema = type({
  detail: 'string',
  instance: 'string',
  title: 'string',
  type: 'string',
}).describe('Unprovisioned')

export type UnprovisionedErrorResponse = typeof UnprovisionedErrorResponseSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AccountIdNotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        detail: 'string',
        instance: 'string',
        title: 'string',
        type: 'string',
      }).describe('Invalid API Key'),
    },
  },
  description: 'The account ID provided does not exist in our system or you do not have access',
}
export const ForbiddenErrorResponse = {
  content: { 'application/json': { schema: UnprovisionedErrorResponseSchema } },
  description: 'Action is forbidden',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: type({ detail: 'string', instance: 'string', title: 'string', type: 'string' }),
    },
  },
  description: 'An internal error has occurred',
}
export const NumberTransferConflictResponseResponse = {
  content: {
    'application/json': {
      schema: type({ detail: 'string', instance: 'string', title: 'string', type: 'string' }),
    },
  },
  description: 'Conflict',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: type({ detail: 'string', instance: 'string', title: 'string', type: 'string' }),
    },
  },
  description: 'Credential is missing or invalid',
}
export const UnprocessableEntityErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        detail: 'string',
        instance: 'string',
        invalid_parameters: type(type({ 'name?': 'string', 'reason?': 'string' })).array(),
        title: 'string',
        type: 'string',
      }),
    },
  },
  description: 'Validation Error',
}

export const getApiKeyBalanceTransfersHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  query: {
    '~standard': type({ start_date: 'string', 'end_date?': 'string', 'subaccount?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ListBalanceTransfersResponseSchema['~standard'] },
})

export const postApiKeyBalanceTransfersHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  json: { '~standard': TransferBalanceOrCreditRequestSchema['~standard'] },
  response: { '~standard': TransferBalanceResponseSchema['~standard'] },
})

export const getApiKeyCreditTransfersHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  query: {
    '~standard': type({ start_date: 'string', 'end_date?': 'string', 'subaccount?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ListCreditTransfersResponseSchema['~standard'] },
})

export const postApiKeyCreditTransfersHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  json: { '~standard': TransferBalanceOrCreditRequestSchema['~standard'] },
  response: { '~standard': TransferCreditResponseSchema['~standard'] },
})

export const getApiKeySubaccountsHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  response: { '~standard': SubaccountsAllResponseSchema['~standard'] },
})

export const postApiKeySubaccountsHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  json: { '~standard': NewSubaccountRequestSchema['~standard'] },
  response: { '~standard': SubaccountCreateResponseSchema['~standard'] },
})

export const getApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string', subaccount_key: 'string' })['~standard'] },
  response: { '~standard': SubaccountResponseSchema['~standard'] },
})

export const patchApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string', subaccount_key: 'string' })['~standard'] },
  json: { '~standard': ModifySubaccountRequestSchema['~standard'] },
  response: { '~standard': SubaccountResponseSchema['~standard'] },
})

export const postApiKeyTransferNumberHandler = defineHandler({
  param: { '~standard': type({ api_key: 'string' })['~standard'] },
  json: { '~standard': TransferNumberRequestSchema['~standard'] },
  response: { '~standard': TransferNumberResponseSchema['~standard'] },
})
