import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InvalidNumberTransferErrorResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        examples: [
          'Failed to perform transfer number {number} from account {from} to {to} - The relationship between these two accounts does not allow for number transfer',
        ],
      }),
    instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: z.string().meta({ examples: ['Invalid Number Transfer'] }),
    type: z
      .string()
      .meta({
        examples: ['https://developer.nexmo.com/api-errors/subaccounts#invalid-number-transfer'],
      }),
  })
  .meta({ description: 'Invalid Transfer' })

export type InvalidNumberTransferErrorResponse = z.infer<
  typeof InvalidNumberTransferErrorResponseSchema
>

export const TransferBalanceResponseSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Balance transfer amount', examples: [123.45] })
    .exactOptional(),
  balance_transfer_id: z
    .string()
    .meta({ description: 'Unique balance transfer ID', examples: ['07b5-46e1-a527-85530e625800'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time when the balance transfer was executed',
      examples: ['2019-03-02T16:34:49Z'],
    })
    .exactOptional(),
  from: z
    .string()
    .meta({ description: 'Account the balance is transferred from', examples: ['7c9738e6'] })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description: 'Reference for the balance transfer',
      examples: ['This gets added to the audit log'],
    })
    .exactOptional(),
  to: z
    .string()
    .meta({ description: 'Account the balance is transferred to', examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferBalanceResponse = z.infer<typeof TransferBalanceResponseSchema>

export const ListBalanceTransfersResponseSchema = z.object({
  _embedded: z
    .object({ balance_transfers: z.array(TransferBalanceResponseSchema).exactOptional() })
    .exactOptional(),
})

export type ListBalanceTransfersResponse = z.infer<typeof ListBalanceTransfersResponseSchema>

export const TransferCreditResponseSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Credit transfer amount', examples: [123.45] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time when the credit transfer was executed',
      examples: ['2019-03-02T16:34:49Z'],
    })
    .exactOptional(),
  credit_transfer_id: z
    .string()
    .meta({ description: 'Unique credit transfer ID', examples: ['07b5-46e1-a527-85530e625800'] })
    .exactOptional(),
  from: z
    .string()
    .meta({ description: 'Account the credit is transferred from', examples: ['7c9738e6'] })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description: 'Reference for the credit transfer',
      examples: ['This gets added to the audit log'],
    })
    .exactOptional(),
  to: z
    .string()
    .meta({ description: 'Account the credit is transferred to', examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferCreditResponse = z.infer<typeof TransferCreditResponseSchema>

export const ListCreditTransfersResponseSchema = z.object({
  _embedded: z
    .object({ 'credit-transfers': z.array(TransferCreditResponseSchema).exactOptional() })
    .exactOptional(),
})

export type ListCreditTransfersResponse = z.infer<typeof ListCreditTransfersResponseSchema>

export const ModifySubaccountRequestSchema = z.object({
  name: z
    .string()
    .meta({ examples: ['Subaccount department B'] })
    .exactOptional(),
  suspended: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  use_primary_account_balance: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type ModifySubaccountRequest = z.infer<typeof ModifySubaccountRequestSchema>

export const NewSubaccountRequestSchema = z.object({
  name: z
    .string()
    .max(80)
    .meta({ examples: ['Subaccount department A'] }),
  secret: z
    .string()
    .meta({ examples: ['Password123'] })
    .exactOptional(),
  use_primary_account_balance: z
    .boolean()
    .default(true)
    .meta({ examples: [false] })
    .exactOptional(),
})

export type NewSubaccountRequest = z.infer<typeof NewSubaccountRequestSchema>

export const ShortcodeNotFoundSchema = z
  .object({
    detail: z
      .string()
      .meta({
        examples: [
          'Could not transfer number {number} from account {from} to {to} - ShortCode not found',
        ],
      }),
    instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: z.string().meta({ examples: ['Invalid Number Transfer'] }),
    type: z
      .string()
      .meta({
        examples: ['https://developer.nexmo.com/api-errors/subaccounts#missing-number-transfer'],
      }),
  })
  .meta({ description: 'Shortcode Not Found' })

export type ShortcodeNotFound = z.infer<typeof ShortcodeNotFoundSchema>

export const SubaccountResponseSchema = z.object({
  api_key: z
    .string()
    .meta({ description: 'Unique subaccount ID.', examples: ['bbe6222f'] })
    .exactOptional(),
  balance: z
    .number()
    .meta({
      description:
        'Balance of the subAccount. Value is null if balance is shared with primary account.',
      examples: [100.25],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'Subaccount creation date and time.', examples: ['2018-03-02T16:34:49Z'] })
    .exactOptional(),
  credit_limit: z
    .number()
    .meta({
      description:
        'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
      examples: [-100.25],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the subaccount.', examples: ['Subaccount department A'] })
    .exactOptional(),
  primary_account_api_key: z
    .string()
    .meta({ description: 'Unique primary account ID.', examples: ['acc6111f'] })
    .exactOptional(),
  suspended: z
    .boolean()
    .meta({ description: 'Subaccount suspension status.', examples: [false] })
    .exactOptional(),
  use_primary_account_balance: z
    .boolean()
    .meta({
      description: 'Flag showing if balance is shared with primary account.',
      examples: [true],
    })
    .exactOptional(),
})

export type SubaccountResponse = z.infer<typeof SubaccountResponseSchema>

export const SubaccountCreateResponseSchema = z.intersection(
  z.object({
    secret: z
      .string()
      .meta({ description: 'API secret of the subaccount.', examples: ['Password123'] })
      .exactOptional(),
  }),
  SubaccountResponseSchema,
)

export type SubaccountCreateResponse = z.infer<typeof SubaccountCreateResponseSchema>

export const SubaccountsAllResponseSchema = z.object({
  _embedded: z
    .object({
      primary_account: SubaccountResponseSchema.exactOptional(),
      subaccounts: z.array(SubaccountResponseSchema).exactOptional(),
    })
    .exactOptional(),
})

export type SubaccountsAllResponse = z.infer<typeof SubaccountsAllResponseSchema>

export const TransferBalanceOrCreditRequestSchema = z.object({
  amount: z.number().meta({ examples: ['123.45'] }),
  from: z.string().meta({ examples: ['7c9738e6'] }),
  reference: z
    .string()
    .meta({ examples: ['This gets added to the audit log'] })
    .exactOptional(),
  to: z.string().meta({ examples: ['ad6dc56f'] }),
})

export type TransferBalanceOrCreditRequest = z.infer<typeof TransferBalanceOrCreditRequestSchema>

export const TransferNumberRequestSchema = z.object({
  country: z
    .string()
    .meta({ examples: ['GB'] })
    .exactOptional(),
  from: z
    .string()
    .meta({ examples: ['7c9738e6'] })
    .exactOptional(),
  number: z
    .number()
    .meta({ examples: ['23507703696'] })
    .exactOptional(),
  to: z
    .string()
    .meta({ examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferNumberRequest = z.infer<typeof TransferNumberRequestSchema>

export const TransferNumberResponseSchema = z.object({
  country: z
    .string()
    .meta({
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
      examples: ['GB'],
    })
    .exactOptional(),
  from: z
    .string()
    .meta({ description: 'Account the number is transferred from', examples: ['7c9738e6'] })
    .exactOptional(),
  number: z
    .string()
    .meta({ description: 'Number transfered', examples: ['235077036'] })
    .exactOptional(),
  to: z
    .string()
    .meta({ description: 'Account the number is transferred to', examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferNumberResponse = z.infer<typeof TransferNumberResponseSchema>

export const UnprovisionedErrorResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        examples: ['Account acc6111f is not provisioned to access Subaccount Provisioning API'],
      }),
    instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: z.string().meta({ examples: ['Authorisation error'] }),
    type: z.string().meta({ examples: ['https://developer.nexmo.com/api-errors#unprovisioned'] }),
  })
  .meta({ description: 'Unprovisioned' })

export type UnprovisionedErrorResponse = z.infer<typeof UnprovisionedErrorResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AccountIdNotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: z
        .object({
          detail: z
            .string()
            .meta({ examples: ["API key 'acc6111f' does not exist, or you do not have access"] }),
          instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
          title: z.string().meta({ examples: ['Invalid API Key'] }),
          type: z
            .string()
            .meta({ examples: ['https://developer.nexmo.com/api-errors#invalid-api-key'] }),
        })
        .meta({ description: 'Invalid API Key' }),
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
      schema: z.object({
        detail: z
          .string()
          .meta({ examples: ['An internal error occurred. Please try again shortly'] }),
        instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
        title: z.string().meta({ examples: ['Internal Error'] }),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors#internal-error'] }),
      }),
    },
  },
  description: 'An internal error has occurred',
}
export const NumberTransferConflictResponseResponse = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({
            examples: [
              'Could not transfer number {number} from account {from} to {to} - ShortCode is already owned by requesting account',
            ],
          }),
        instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
        title: z.string().meta({ examples: ['Transfer Conflict'] }),
        type: z
          .string()
          .meta({
            examples: ['https://developer.nexmo.com/api-errors/subaccounts#transfer-conflict'],
          }),
      }),
    },
  },
  description: 'Conflict',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z.string().meta({ examples: ['You did not provide correct credentials'] }),
        instance: z.string().meta({ examples: ['798b8f199c45014ab7b08bfe9cc1c12c'] }),
        title: z.string().meta({ examples: ['Invalid credentials supplied'] }),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors#unauthorized'] }),
      }),
    },
  },
  description: 'Credential is missing or invalid',
}
export const UnprocessableEntityErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z.string().meta({ examples: ['The request failed due to validation errors'] }),
        instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
        invalid_parameters: z.array(
          z.object({
            name: z
              .string()
              .meta({ examples: ['use_primary_account_balance'] })
              .exactOptional(),
            reason: z
              .string()
              .meta({ examples: ["Should be either 'true' or 'false'"] })
              .exactOptional(),
          }),
        ),
        title: z.string().meta({ examples: ['Bad Request'] }),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors/subaccounts#validation'] }),
      }),
    },
  },
  description: 'Validation Error',
}

export const getApiKeyBalanceTransfersHandler = defineHandler({
  param: z.object({ api_key: z.string() }),
  query: z.object({
    start_date: z.string(),
    end_date: z.string().exactOptional(),
    subaccount: z.string().exactOptional(),
  }),
  response: ListBalanceTransfersResponseSchema,
})

export const postApiKeyBalanceTransfersHandler = defineHandler({
  param: z.object({ api_key: z.string() }),
  json: TransferBalanceOrCreditRequestSchema,
  response: TransferBalanceResponseSchema,
})

export const getApiKeyCreditTransfersHandler = defineHandler({
  param: z.object({ api_key: z.string() }),
  query: z.object({
    start_date: z.string(),
    end_date: z.string().exactOptional(),
    subaccount: z.string().exactOptional(),
  }),
  response: ListCreditTransfersResponseSchema,
})

export const postApiKeyCreditTransfersHandler = defineHandler({
  param: z.object({ api_key: z.string() }),
  json: TransferBalanceOrCreditRequestSchema,
  response: TransferCreditResponseSchema,
})

export const getApiKeySubaccountsHandler = defineHandler({
  param: z.object({ api_key: z.string() }),
  response: SubaccountsAllResponseSchema,
})

export const postApiKeySubaccountsHandler = defineHandler({
  param: z.object({ api_key: z.string() }),
  json: NewSubaccountRequestSchema,
  response: SubaccountCreateResponseSchema,
})

export const getApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: z.object({ api_key: z.string(), subaccount_key: z.string() }),
  response: SubaccountResponseSchema,
})

export const patchApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: z.object({ api_key: z.string(), subaccount_key: z.string() }),
  json: ModifySubaccountRequestSchema,
  response: SubaccountResponseSchema,
})

export const postApiKeyTransferNumberHandler = defineHandler({
  param: z.object({ api_key: z.string() }),
  json: TransferNumberRequestSchema,
  response: TransferNumberResponseSchema,
})
