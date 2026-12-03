import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InvalidNumberTransferErrorResponseSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Failed to perform transfer number {number} from account {from} to {to} - The relationship between these two accounts does not allow for number transfer',
        ],
      }),
    ),
    instance: v.pipe(v.string(), v.metadata({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] })),
    title: v.pipe(v.string(), v.metadata({ examples: ['Invalid Number Transfer'] })),
    type: v.pipe(
      v.string(),
      v.metadata({
        examples: ['https://developer.nexmo.com/api-errors/subaccounts#invalid-number-transfer'],
      }),
    ),
  }),
  v.description('Invalid Transfer'),
)

export type InvalidNumberTransferErrorResponse = v.InferOutput<
  typeof InvalidNumberTransferErrorResponseSchema
>

export const TransferBalanceResponseSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('Balance transfer amount'),
      v.metadata({ examples: [123.45] }),
    ),
    balance_transfer_id: v.pipe(
      v.string(),
      v.description('Unique balance transfer ID'),
      v.metadata({ examples: ['07b5-46e1-a527-85530e625800'] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('The date and time when the balance transfer was executed'),
      v.metadata({ examples: ['2019-03-02T16:34:49Z'] }),
    ),
    from: v.pipe(
      v.string(),
      v.description('Account the balance is transferred from'),
      v.metadata({ examples: ['7c9738e6'] }),
    ),
    reference: v.pipe(
      v.string(),
      v.description('Reference for the balance transfer'),
      v.metadata({ examples: ['This gets added to the audit log'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('Account the balance is transferred to'),
      v.metadata({ examples: ['ad6dc56f'] }),
    ),
  }),
)

export type TransferBalanceResponse = v.InferOutput<typeof TransferBalanceResponseSchema>

export const ListBalanceTransfersResponseSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ balance_transfers: v.array(TransferBalanceResponseSchema) })),
  }),
)

export type ListBalanceTransfersResponse = v.InferOutput<typeof ListBalanceTransfersResponseSchema>

export const TransferCreditResponseSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('Credit transfer amount'),
      v.metadata({ examples: [123.45] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('The date and time when the credit transfer was executed'),
      v.metadata({ examples: ['2019-03-02T16:34:49Z'] }),
    ),
    credit_transfer_id: v.pipe(
      v.string(),
      v.description('Unique credit transfer ID'),
      v.metadata({ examples: ['07b5-46e1-a527-85530e625800'] }),
    ),
    from: v.pipe(
      v.string(),
      v.description('Account the credit is transferred from'),
      v.metadata({ examples: ['7c9738e6'] }),
    ),
    reference: v.pipe(
      v.string(),
      v.description('Reference for the credit transfer'),
      v.metadata({ examples: ['This gets added to the audit log'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('Account the credit is transferred to'),
      v.metadata({ examples: ['ad6dc56f'] }),
    ),
  }),
)

export type TransferCreditResponse = v.InferOutput<typeof TransferCreditResponseSchema>

export const ListCreditTransfersResponseSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ 'credit-transfers': v.array(TransferCreditResponseSchema) })),
  }),
)

export type ListCreditTransfersResponse = v.InferOutput<typeof ListCreditTransfersResponseSchema>

export const ModifySubaccountRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['Subaccount department B'] })),
    suspended: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    use_primary_account_balance: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type ModifySubaccountRequest = v.InferOutput<typeof ModifySubaccountRequestSchema>

export const NewSubaccountRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(80)),
    v.metadata({ examples: ['Subaccount department A'] }),
  ),
  secret: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Password123'] }))),
  use_primary_account_balance: v.pipe(
    v.optional(v.boolean(), true),
    v.metadata({ examples: [false] }),
  ),
})

export type NewSubaccountRequest = v.InferOutput<typeof NewSubaccountRequestSchema>

export const ShortcodeNotFoundSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Could not transfer number {number} from account {from} to {to} - ShortCode not found',
        ],
      }),
    ),
    instance: v.pipe(v.string(), v.metadata({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] })),
    title: v.pipe(v.string(), v.metadata({ examples: ['Invalid Number Transfer'] })),
    type: v.pipe(
      v.string(),
      v.metadata({
        examples: ['https://developer.nexmo.com/api-errors/subaccounts#missing-number-transfer'],
      }),
    ),
  }),
  v.description('Shortcode Not Found'),
)

export type ShortcodeNotFound = v.InferOutput<typeof ShortcodeNotFoundSchema>

export const SubaccountResponseSchema = v.partial(
  v.object({
    api_key: v.pipe(
      v.string(),
      v.description('Unique subaccount ID.'),
      v.metadata({ examples: ['bbe6222f'] }),
    ),
    balance: v.pipe(
      v.number(),
      v.description(
        'Balance of the subAccount. Value is null if balance is shared with primary account.',
      ),
      v.metadata({ examples: [100.25] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('Subaccount creation date and time.'),
      v.metadata({ examples: ['2018-03-02T16:34:49Z'] }),
    ),
    credit_limit: v.pipe(
      v.number(),
      v.description(
        'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
      ),
      v.metadata({ examples: [-100.25] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the subaccount.'),
      v.metadata({ examples: ['Subaccount department A'] }),
    ),
    primary_account_api_key: v.pipe(
      v.string(),
      v.description('Unique primary account ID.'),
      v.metadata({ examples: ['acc6111f'] }),
    ),
    suspended: v.pipe(
      v.boolean(),
      v.description('Subaccount suspension status.'),
      v.metadata({ examples: [false] }),
    ),
    use_primary_account_balance: v.pipe(
      v.boolean(),
      v.description('Flag showing if balance is shared with primary account.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type SubaccountResponse = v.InferOutput<typeof SubaccountResponseSchema>

export const SubaccountCreateResponseSchema = v.intersect([
  v.partial(
    v.object({
      secret: v.pipe(
        v.string(),
        v.description('API secret of the subaccount.'),
        v.metadata({ examples: ['Password123'] }),
      ),
    }),
  ),
  SubaccountResponseSchema,
])

export type SubaccountCreateResponse = v.InferOutput<typeof SubaccountCreateResponseSchema>

export const SubaccountsAllResponseSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        primary_account: SubaccountResponseSchema,
        subaccounts: v.array(SubaccountResponseSchema),
      }),
    ),
  }),
)

export type SubaccountsAllResponse = v.InferOutput<typeof SubaccountsAllResponseSchema>

export const TransferBalanceOrCreditRequestSchema = v.object({
  amount: v.pipe(v.number(), v.metadata({ examples: ['123.45'] })),
  from: v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] })),
  reference: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['This gets added to the audit log'] })),
  ),
  to: v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] })),
})

export type TransferBalanceOrCreditRequest = v.InferOutput<
  typeof TransferBalanceOrCreditRequestSchema
>

export const TransferNumberRequestSchema = v.partial(
  v.object({
    country: v.pipe(v.string(), v.metadata({ examples: ['GB'] })),
    from: v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] })),
    number: v.pipe(v.number(), v.metadata({ examples: ['23507703696'] })),
    to: v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] })),
  }),
)

export type TransferNumberRequest = v.InferOutput<typeof TransferNumberRequestSchema>

export const TransferNumberResponseSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description('The two character country code in ISO 3166-1 alpha-2 format'),
      v.metadata({ examples: ['GB'] }),
    ),
    from: v.pipe(
      v.string(),
      v.description('Account the number is transferred from'),
      v.metadata({ examples: ['7c9738e6'] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('Number transfered'),
      v.metadata({ examples: ['235077036'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('Account the number is transferred to'),
      v.metadata({ examples: ['ad6dc56f'] }),
    ),
  }),
)

export type TransferNumberResponse = v.InferOutput<typeof TransferNumberResponseSchema>

export const UnprovisionedErrorResponseSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Account acc6111f is not provisioned to access Subaccount Provisioning API'],
      }),
    ),
    instance: v.pipe(v.string(), v.metadata({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] })),
    title: v.pipe(v.string(), v.metadata({ examples: ['Authorisation error'] })),
    type: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors#unprovisioned'] }),
    ),
  }),
  v.description('Unprovisioned'),
)

export type UnprovisionedErrorResponse = v.InferOutput<typeof UnprovisionedErrorResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AccountIdNotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          detail: v.pipe(
            v.string(),
            v.metadata({
              examples: ["API key 'acc6111f' does not exist, or you do not have access"],
            }),
          ),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Invalid API Key'] })),
          type: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://developer.nexmo.com/api-errors#invalid-api-key'] }),
          ),
        }),
        v.description('Invalid API Key'),
      ),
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
      schema: v.object({
        detail: v.pipe(
          v.string(),
          v.metadata({ examples: ['An internal error occurred. Please try again shortly'] }),
        ),
        instance: v.pipe(
          v.string(),
          v.metadata({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
        ),
        title: v.pipe(v.string(), v.metadata({ examples: ['Internal Error'] })),
        type: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://developer.nexmo.com/api-errors#internal-error'] }),
        ),
      }),
    },
  },
  description: 'An internal error has occurred',
}
export const NumberTransferConflictResponseResponse = {
  content: {
    'application/json': {
      schema: v.object({
        detail: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Could not transfer number {number} from account {from} to {to} - ShortCode is already owned by requesting account',
            ],
          }),
        ),
        instance: v.pipe(
          v.string(),
          v.metadata({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
        ),
        title: v.pipe(v.string(), v.metadata({ examples: ['Transfer Conflict'] })),
        type: v.pipe(
          v.string(),
          v.metadata({
            examples: ['https://developer.nexmo.com/api-errors/subaccounts#transfer-conflict'],
          }),
        ),
      }),
    },
  },
  description: 'Conflict',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: v.object({
        detail: v.pipe(
          v.string(),
          v.metadata({ examples: ['You did not provide correct credentials'] }),
        ),
        instance: v.pipe(
          v.string(),
          v.metadata({ examples: ['798b8f199c45014ab7b08bfe9cc1c12c'] }),
        ),
        title: v.pipe(v.string(), v.metadata({ examples: ['Invalid credentials supplied'] })),
        type: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://developer.nexmo.com/api-errors#unauthorized'] }),
        ),
      }),
    },
  },
  description: 'Credential is missing or invalid',
}
export const UnprocessableEntityErrorResponse = {
  content: {
    'application/json': {
      schema: v.object({
        detail: v.pipe(
          v.string(),
          v.metadata({ examples: ['The request failed due to validation errors'] }),
        ),
        instance: v.pipe(
          v.string(),
          v.metadata({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
        ),
        invalid_parameters: v.array(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['use_primary_account_balance'] })),
              reason: v.pipe(
                v.string(),
                v.metadata({ examples: ["Should be either 'true' or 'false'"] }),
              ),
            }),
          ),
        ),
        title: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
        type: v.pipe(
          v.string(),
          v.metadata({
            examples: ['https://developer.nexmo.com/api-errors/subaccounts#validation'],
          }),
        ),
      }),
    },
  },
  description: 'Validation Error',
}

export const getApiKeyBalanceTransfersHandler = defineHandler({
  param: v.object({ api_key: v.string() }),
  query: v.object({
    start_date: v.string(),
    end_date: v.optional(v.string()),
    subaccount: v.optional(v.string()),
  }),
  response: ListBalanceTransfersResponseSchema,
})

export const postApiKeyBalanceTransfersHandler = defineHandler({
  param: v.object({ api_key: v.string() }),
  json: TransferBalanceOrCreditRequestSchema,
  response: TransferBalanceResponseSchema,
})

export const getApiKeyCreditTransfersHandler = defineHandler({
  param: v.object({ api_key: v.string() }),
  query: v.object({
    start_date: v.string(),
    end_date: v.optional(v.string()),
    subaccount: v.optional(v.string()),
  }),
  response: ListCreditTransfersResponseSchema,
})

export const postApiKeyCreditTransfersHandler = defineHandler({
  param: v.object({ api_key: v.string() }),
  json: TransferBalanceOrCreditRequestSchema,
  response: TransferCreditResponseSchema,
})

export const getApiKeySubaccountsHandler = defineHandler({
  param: v.object({ api_key: v.string() }),
  response: SubaccountsAllResponseSchema,
})

export const postApiKeySubaccountsHandler = defineHandler({
  param: v.object({ api_key: v.string() }),
  json: NewSubaccountRequestSchema,
  response: SubaccountCreateResponseSchema,
})

export const getApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: v.object({ api_key: v.string(), subaccount_key: v.string() }),
  response: SubaccountResponseSchema,
})

export const patchApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: v.object({ api_key: v.string(), subaccount_key: v.string() }),
  json: ModifySubaccountRequestSchema,
  response: SubaccountResponseSchema,
})

export const postApiKeyTransferNumberHandler = defineHandler({
  param: v.object({ api_key: v.string() }),
  json: TransferNumberRequestSchema,
  response: TransferNumberResponseSchema,
})
