import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AmountSchema = z.object({
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type Amount = z.infer<typeof AmountSchema>

export const BalanceTransferTypeSchema = z.enum([
  'tax',
  'fee',
  'terminalSale',
  'credit',
  'debit',
  'adjustment',
])

export type BalanceTransferType = z.infer<typeof BalanceTransferTypeSchema>

export const BalanceTransferRequestSchema = z.object({
  amount: AmountSchema.meta({ description: 'The amount of the transfer.' }),
  fromMerchant: z
    .string()
    .min(1)
    .meta({
      description:
        'The unique identifier of the source merchant account from which funds are deducted.',
    }),
  reference: z
    .string()
    .min(0)
    .max(80)
    .meta({ description: 'A reference for the balance transfer. Maximum length: 80 characters.' })
    .exactOptional(),
  toMerchant: z
    .string()
    .min(1)
    .meta({
      description:
        'The unique identifier of the destination merchant account to which funds are transferred.',
    }),
  type: BalanceTransferTypeSchema.meta({
    description:
      'The type of balance transfer. Possible values: **tax**, **fee**, **terminalSale**, **credit**, **debit**, and **adjustment**.',
  }),
})

export type BalanceTransferRequest = z.infer<typeof BalanceTransferRequestSchema>

export const BalanceTransferResponseSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the balance transfer was performed.' }),
  pspReference: z
    .string()
    .meta({
      description: "Adyen's 16-character string reference associated with the balance transfer.",
    }),
})

export type BalanceTransferResponse = z.infer<typeof BalanceTransferResponseSchema>

export const MerchantBalanceSchema = z.object({
  availableFund: AmountSchema.exactOptional(),
  deposit: AmountSchema.exactOptional(),
  merchantAccount: z.string().exactOptional(),
  nextPayout: AmountSchema.exactOptional(),
  pendingBalance: AmountSchema.exactOptional(),
  reserve: AmountSchema.exactOptional(),
})

export type MerchantBalance = z.infer<typeof MerchantBalanceSchema>

export const CompanyBalancesSchema = z.object({
  merchantBalancesOverview: z.array(MerchantBalanceSchema).exactOptional(),
})

export type CompanyBalances = z.infer<typeof CompanyBalancesSchema>

export const InvalidFieldSchema = z.object({
  message: z.string().meta({ description: 'Description of the validation error.' }),
  name: z.string().meta({ description: 'The field that has an invalid value.' }),
  value: z.string().meta({ description: 'The invalid value.' }),
})

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getBalanceOverviewCompaniesCompanyAccountCodeBalancesHandler = defineHandler({
  param: z.object({ companyAccountCode: z.string() }),
  query: z.object({ currency: z.string().min(1) }),
  response: CompanyBalancesSchema,
})

export const getBalanceOverviewMerchantsMerchantAccountCodeBalancesHandler = defineHandler({
  param: z.object({ merchantAccountCode: z.string() }),
  query: z.object({ currency: z.string().min(1) }),
  response: MerchantBalanceSchema,
})

export const postBalanceTransfersHandler = defineHandler({
  json: BalanceTransferRequestSchema,
  response: BalanceTransferResponseSchema,
})
