import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AmountSchema = v.object({
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
  ),
  value: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  ),
})

export type Amount = v.InferOutput<typeof AmountSchema>

export const BalanceTransferTypeSchema = v.picklist([
  'tax',
  'fee',
  'terminalSale',
  'credit',
  'debit',
  'adjustment',
])

export type BalanceTransferType = v.InferOutput<typeof BalanceTransferTypeSchema>

export const BalanceTransferRequestSchema = v.object({
  amount: v.pipe(AmountSchema, v.description('The amount of the transfer.')),
  fromMerchant: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The unique identifier of the source merchant account from which funds are deducted.',
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)),
      v.description('A reference for the balance transfer. Maximum length: 80 characters.'),
    ),
  ),
  toMerchant: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The unique identifier of the destination merchant account to which funds are transferred.',
    ),
  ),
  type: v.pipe(
    BalanceTransferTypeSchema,
    v.description(
      'The type of balance transfer. Possible values: **tax**, **fee**, **terminalSale**, **credit**, **debit**, and **adjustment**.',
    ),
  ),
})

export type BalanceTransferRequest = v.InferOutput<typeof BalanceTransferRequestSchema>

export const BalanceTransferResponseSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date when the balance transfer was performed.'),
  ),
  pspReference: v.pipe(
    v.string(),
    v.description("Adyen's 16-character string reference associated with the balance transfer."),
  ),
})

export type BalanceTransferResponse = v.InferOutput<typeof BalanceTransferResponseSchema>

export const MerchantBalanceSchema = v.partial(
  v.object({
    availableFund: AmountSchema,
    deposit: AmountSchema,
    merchantAccount: v.string(),
    nextPayout: AmountSchema,
    pendingBalance: AmountSchema,
    reserve: AmountSchema,
  }),
)

export type MerchantBalance = v.InferOutput<typeof MerchantBalanceSchema>

export const CompanyBalancesSchema = v.partial(
  v.object({ merchantBalancesOverview: v.array(MerchantBalanceSchema) }),
)

export type CompanyBalances = v.InferOutput<typeof CompanyBalancesSchema>

export const InvalidFieldSchema = v.object({
  message: v.pipe(v.string(), v.description('Description of the validation error.')),
  name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
  value: v.pipe(v.string(), v.description('The invalid value.')),
})

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
      errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
      instance: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the specific occurrence of the problem if applicable.',
        ),
      ),
      invalidFields: v.pipe(
        v.array(InvalidFieldSchema),
        v.description('Array of fields with validation errors when applicable.'),
      ),
      requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status code.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('A short, human-readable summary of the problem type.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
        ),
      ),
    }),
  ),
  v.description('Standardized error response following RFC-7807 format'),
  v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getBalanceOverviewCompaniesCompanyAccountCodeBalancesHandler = defineHandler({
  param: v.object({ companyAccountCode: v.string() }),
  query: v.object({ currency: v.pipe(v.string(), v.minCodePoints(1)) }),
  response: CompanyBalancesSchema,
})

export const getBalanceOverviewMerchantsMerchantAccountCodeBalancesHandler = defineHandler({
  param: v.object({ merchantAccountCode: v.string() }),
  query: v.object({ currency: v.pipe(v.string(), v.minCodePoints(1)) }),
  response: MerchantBalanceSchema,
})

export const postBalanceTransfersHandler = defineHandler({
  json: BalanceTransferRequestSchema,
  response: BalanceTransferResponseSchema,
})
