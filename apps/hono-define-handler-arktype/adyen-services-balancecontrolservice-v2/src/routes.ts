import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AmountSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
})

export type Amount = typeof AmountSchema.infer

export const BalanceTransferTypeSchema = type(
  "'tax' | 'fee' | 'terminalSale' | 'credit' | 'debit' | 'adjustment'",
)

export type BalanceTransferType = typeof BalanceTransferTypeSchema.infer

export const BalanceTransferRequestSchema = type({
  amount: AmountSchema.describe('The amount of the transfer.'),
  fromMerchant: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The unique identifier of the source merchant account from which funds are deducted.',
    ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('A reference for the balance transfer. Maximum length: 80 characters.'),
  toMerchant: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The unique identifier of the destination merchant account to which funds are transferred.',
    ),
  type: BalanceTransferTypeSchema.describe(
    'The type of balance transfer. Possible values: **tax**, **fee**, **terminalSale**, **credit**, **debit**, and **adjustment**.',
  ),
})

export type BalanceTransferRequest = typeof BalanceTransferRequestSchema.infer

export const BalanceTransferResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the balance transfer was performed.'),
  pspReference: type('string').describe(
    "Adyen's 16-character string reference associated with the balance transfer.",
  ),
})

export type BalanceTransferResponse = typeof BalanceTransferResponseSchema.infer

export const MerchantBalanceSchema = type({
  'availableFund?': AmountSchema,
  'deposit?': AmountSchema,
  'merchantAccount?': 'string',
  'nextPayout?': AmountSchema,
  'pendingBalance?': AmountSchema,
  'reserve?': AmountSchema,
})

export type MerchantBalance = typeof MerchantBalanceSchema.infer

export const CompanyBalancesSchema = type({
  'merchantBalancesOverview?': type(MerchantBalanceSchema).array(),
})

export type CompanyBalances = typeof CompanyBalancesSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getBalanceOverviewCompaniesCompanyAccountCodeBalancesHandler = defineHandler({
  param: { '~standard': type({ companyAccountCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      currency: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': CompanyBalancesSchema['~standard'] },
})

export const getBalanceOverviewMerchantsMerchantAccountCodeBalancesHandler = defineHandler({
  param: { '~standard': type({ merchantAccountCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      currency: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': MerchantBalanceSchema['~standard'] },
})

export const postBalanceTransfersHandler = defineHandler({
  json: { '~standard': BalanceTransferRequestSchema['~standard'] },
  response: { '~standard': BalanceTransferResponseSchema['~standard'] },
})
