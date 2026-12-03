import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const InvalidNumberTransferErrorResponseSchema = Schema.Struct({
  detail: Schema.String.annotate({
    jsonSchemaExamples: [
      'Failed to perform transfer number {number} from account {from} to {to} - The relationship between these two accounts does not allow for number transfer',
    ],
  }),
  instance: Schema.String.annotate({ jsonSchemaExamples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Invalid Number Transfer'] }),
  type: Schema.String.annotate({
    jsonSchemaExamples: [
      'https://developer.nexmo.com/api-errors/subaccounts#invalid-number-transfer',
    ],
  }),
}).annotate({ description: 'Invalid Transfer' })

export type InvalidNumberTransferErrorResponse = Schema.Schema.Type<
  typeof InvalidNumberTransferErrorResponseSchema
>

export const TransferBalanceResponseSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Balance transfer amount',
      jsonSchemaExamples: [123.45],
    }),
  ),
  balance_transfer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique balance transfer ID',
      jsonSchemaExamples: ['07b5-46e1-a527-85530e625800'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time when the balance transfer was executed',
      jsonSchemaExamples: ['2019-03-02T16:34:49Z'],
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account the balance is transferred from',
      jsonSchemaExamples: ['7c9738e6'],
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference for the balance transfer',
      jsonSchemaExamples: ['This gets added to the audit log'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account the balance is transferred to',
      jsonSchemaExamples: ['ad6dc56f'],
    }),
  ),
})

export type TransferBalanceResponse = Schema.Schema.Type<typeof TransferBalanceResponseSchema>

export const ListBalanceTransfersResponseSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      balance_transfers: Schema.optionalKey(Schema.Array(TransferBalanceResponseSchema)),
    }),
  ),
})

export type ListBalanceTransfersResponse = Schema.Schema.Type<
  typeof ListBalanceTransfersResponseSchema
>

export const TransferCreditResponseSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit transfer amount', jsonSchemaExamples: [123.45] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time when the credit transfer was executed',
      jsonSchemaExamples: ['2019-03-02T16:34:49Z'],
    }),
  ),
  credit_transfer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique credit transfer ID',
      jsonSchemaExamples: ['07b5-46e1-a527-85530e625800'],
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account the credit is transferred from',
      jsonSchemaExamples: ['7c9738e6'],
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference for the credit transfer',
      jsonSchemaExamples: ['This gets added to the audit log'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account the credit is transferred to',
      jsonSchemaExamples: ['ad6dc56f'],
    }),
  ),
})

export type TransferCreditResponse = Schema.Schema.Type<typeof TransferCreditResponseSchema>

export const ListCreditTransfersResponseSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      'credit-transfers': Schema.optionalKey(Schema.Array(TransferCreditResponseSchema)),
    }),
  ),
})

export type ListCreditTransfersResponse = Schema.Schema.Type<
  typeof ListCreditTransfersResponseSchema
>

export const ModifySubaccountRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Subaccount department B'] }),
  ),
  suspended: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  use_primary_account_balance: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
})

export type ModifySubaccountRequest = Schema.Schema.Type<typeof ModifySubaccountRequestSchema>

export const NewSubaccountRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Subaccount department A'] }),
  secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Password123'] })),
  use_primary_account_balance: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ jsonSchemaExamples: [false] }),
})

export type NewSubaccountRequest = Schema.Schema.Type<typeof NewSubaccountRequestSchema>

export const ShortcodeNotFoundSchema = Schema.Struct({
  detail: Schema.String.annotate({
    jsonSchemaExamples: [
      'Could not transfer number {number} from account {from} to {to} - ShortCode not found',
    ],
  }),
  instance: Schema.String.annotate({ jsonSchemaExamples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Invalid Number Transfer'] }),
  type: Schema.String.annotate({
    jsonSchemaExamples: [
      'https://developer.nexmo.com/api-errors/subaccounts#missing-number-transfer',
    ],
  }),
}).annotate({ description: 'Shortcode Not Found' })

export type ShortcodeNotFound = Schema.Schema.Type<typeof ShortcodeNotFoundSchema>

export const SubaccountResponseSchema = Schema.Struct({
  api_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique subaccount ID.',
      jsonSchemaExamples: ['bbe6222f'],
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Balance of the subAccount. Value is null if balance is shared with primary account.',
      jsonSchemaExamples: [100.25],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subaccount creation date and time.',
      jsonSchemaExamples: ['2018-03-02T16:34:49Z'],
    }),
  ),
  credit_limit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
      jsonSchemaExamples: [-100.25],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the subaccount.',
      jsonSchemaExamples: ['Subaccount department A'],
    }),
  ),
  primary_account_api_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique primary account ID.',
      jsonSchemaExamples: ['acc6111f'],
    }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Subaccount suspension status.',
      jsonSchemaExamples: [false],
    }),
  ),
  use_primary_account_balance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag showing if balance is shared with primary account.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type SubaccountResponse = Schema.Schema.Type<typeof SubaccountResponseSchema>

export const SubaccountCreateResponseSchema = (() => {
  const M0 = Schema.Struct({
    secret: Schema.optionalKey(
      Schema.String.annotate({
        description: 'API secret of the subaccount.',
        jsonSchemaExamples: ['Password123'],
      }),
    ),
  })
  const M1 = SubaccountResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SubaccountCreateResponse = Schema.Schema.Type<typeof SubaccountCreateResponseSchema>

export const SubaccountsAllResponseSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      primary_account: Schema.optionalKey(SubaccountResponseSchema),
      subaccounts: Schema.optionalKey(Schema.Array(SubaccountResponseSchema)),
    }),
  ),
})

export type SubaccountsAllResponse = Schema.Schema.Type<typeof SubaccountsAllResponseSchema>

export const TransferBalanceOrCreditRequestSchema = Schema.Struct({
  amount: Schema.Number.annotate({ jsonSchemaExamples: ['123.45'] }),
  from: Schema.String.annotate({ jsonSchemaExamples: ['7c9738e6'] }),
  reference: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['This gets added to the audit log'] }),
  ),
  to: Schema.String.annotate({ jsonSchemaExamples: ['ad6dc56f'] }),
})

export type TransferBalanceOrCreditRequest = Schema.Schema.Type<
  typeof TransferBalanceOrCreditRequestSchema
>

export const TransferNumberRequestSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GB'] })),
  from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['7c9738e6'] })),
  number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['23507703696'] })),
  to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ad6dc56f'] })),
})

export type TransferNumberRequest = Schema.Schema.Type<typeof TransferNumberRequestSchema>

export const TransferNumberResponseSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account the number is transferred from',
      jsonSchemaExamples: ['7c9738e6'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number transfered', jsonSchemaExamples: ['235077036'] }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account the number is transferred to',
      jsonSchemaExamples: ['ad6dc56f'],
    }),
  ),
})

export type TransferNumberResponse = Schema.Schema.Type<typeof TransferNumberResponseSchema>

export const UnprovisionedErrorResponseSchema = Schema.Struct({
  detail: Schema.String.annotate({
    jsonSchemaExamples: [
      'Account acc6111f is not provisioned to access Subaccount Provisioning API',
    ],
  }),
  instance: Schema.String.annotate({ jsonSchemaExamples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Authorisation error'] }),
  type: Schema.String.annotate({
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#unprovisioned'],
  }),
}).annotate({ description: 'Unprovisioned' })

export type UnprovisionedErrorResponse = Schema.Schema.Type<typeof UnprovisionedErrorResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AccountIdNotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.String.annotate({
          jsonSchemaExamples: ["API key 'acc6111f' does not exist, or you do not have access"],
        }),
        instance: Schema.String.annotate({
          jsonSchemaExamples: ['158b8f199c45014ab7b08bfe9cc1c12c'],
        }),
        title: Schema.String.annotate({ jsonSchemaExamples: ['Invalid API Key'] }),
        type: Schema.String.annotate({
          jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#invalid-api-key'],
        }),
      }).annotate({ description: 'Invalid API Key' }),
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
      schema: Schema.Struct({
        detail: Schema.String.annotate({
          jsonSchemaExamples: ['An internal error occurred. Please try again shortly'],
        }),
        instance: Schema.String.annotate({
          jsonSchemaExamples: ['158b8f199c45014ab7b08bfe9cc1c12c'],
        }),
        title: Schema.String.annotate({ jsonSchemaExamples: ['Internal Error'] }),
        type: Schema.String.annotate({
          jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#internal-error'],
        }),
      }),
    },
  },
  description: 'An internal error has occurred',
}
export const NumberTransferConflictResponseResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.String.annotate({
          jsonSchemaExamples: [
            'Could not transfer number {number} from account {from} to {to} - ShortCode is already owned by requesting account',
          ],
        }),
        instance: Schema.String.annotate({
          jsonSchemaExamples: ['158b8f199c45014ab7b08bfe9cc1c12c'],
        }),
        title: Schema.String.annotate({ jsonSchemaExamples: ['Transfer Conflict'] }),
        type: Schema.String.annotate({
          jsonSchemaExamples: [
            'https://developer.nexmo.com/api-errors/subaccounts#transfer-conflict',
          ],
        }),
      }),
    },
  },
  description: 'Conflict',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.String.annotate({
          jsonSchemaExamples: ['You did not provide correct credentials'],
        }),
        instance: Schema.String.annotate({
          jsonSchemaExamples: ['798b8f199c45014ab7b08bfe9cc1c12c'],
        }),
        title: Schema.String.annotate({ jsonSchemaExamples: ['Invalid credentials supplied'] }),
        type: Schema.String.annotate({
          jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#unauthorized'],
        }),
      }),
    },
  },
  description: 'Credential is missing or invalid',
}
export const UnprocessableEntityErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.String.annotate({
          jsonSchemaExamples: ['The request failed due to validation errors'],
        }),
        instance: Schema.String.annotate({
          jsonSchemaExamples: ['158b8f199c45014ab7b08bfe9cc1c12c'],
        }),
        invalid_parameters: Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['use_primary_account_balance'] }),
            ),
            reason: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ["Should be either 'true' or 'false'"],
              }),
            ),
          }),
        ),
        title: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
        type: Schema.String.annotate({
          jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/subaccounts#validation'],
        }),
      }),
    },
  },
  description: 'Validation Error',
}

export const getApiKeyBalanceTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      end_date: Schema.optionalKey(Schema.String),
      subaccount: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBalanceTransfersResponseSchema),
})

export const postApiKeyBalanceTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  json: Schema.toStandardSchemaV1(TransferBalanceOrCreditRequestSchema),
  response: Schema.toStandardSchemaV1(TransferBalanceResponseSchema),
})

export const getApiKeyCreditTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      end_date: Schema.optionalKey(Schema.String),
      subaccount: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCreditTransfersResponseSchema),
})

export const postApiKeyCreditTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  json: Schema.toStandardSchemaV1(TransferBalanceOrCreditRequestSchema),
  response: Schema.toStandardSchemaV1(TransferCreditResponseSchema),
})

export const getApiKeySubaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  response: Schema.toStandardSchemaV1(SubaccountsAllResponseSchema),
})

export const postApiKeySubaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  json: Schema.toStandardSchemaV1(NewSubaccountRequestSchema),
  response: Schema.toStandardSchemaV1(SubaccountCreateResponseSchema),
})

export const getApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.String, subaccount_key: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SubaccountResponseSchema),
})

export const patchApiKeySubaccountsSubaccountKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.String, subaccount_key: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ModifySubaccountRequestSchema),
  response: Schema.toStandardSchemaV1(SubaccountResponseSchema),
})

export const postApiKeyTransferNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  json: Schema.toStandardSchemaV1(TransferNumberRequestSchema),
  response: Schema.toStandardSchemaV1(TransferNumberResponseSchema),
})
