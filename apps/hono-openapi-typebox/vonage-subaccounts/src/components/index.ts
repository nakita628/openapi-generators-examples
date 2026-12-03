import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const InvalidNumberTransferErrorResponseSchema = Type.Object(
  {
    detail: Type.String({
      examples: [
        'Failed to perform transfer number {number} from account {from} to {to} - The relationship between these two accounts does not allow for number transfer',
      ],
    }),
    instance: Type.String({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: Type.String({ examples: ['Invalid Number Transfer'] }),
    type: Type.String({
      examples: ['https://developer.nexmo.com/api-errors/subaccounts#invalid-number-transfer'],
    }),
  },
  { ref: 'InvalidNumberTransferErrorResponse', description: 'Invalid Transfer' },
)

export type InvalidNumberTransferErrorResponse = Static<
  typeof InvalidNumberTransferErrorResponseSchema
>

export const TransferBalanceResponseSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Balance transfer amount', examples: [123.45] }),
    ),
    balance_transfer_id: Type.Optional(
      Type.String({
        description: 'Unique balance transfer ID',
        examples: ['07b5-46e1-a527-85530e625800'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time when the balance transfer was executed',
        examples: ['2019-03-02T16:34:49Z'],
      }),
    ),
    from: Type.Optional(
      Type.String({
        description: 'Account the balance is transferred from',
        examples: ['7c9738e6'],
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description: 'Reference for the balance transfer',
        examples: ['This gets added to the audit log'],
      }),
    ),
    to: Type.Optional(
      Type.String({ description: 'Account the balance is transferred to', examples: ['ad6dc56f'] }),
    ),
  },
  { ref: 'TransferBalanceResponse' },
)

export type TransferBalanceResponse = Static<typeof TransferBalanceResponseSchema>

export const ListBalanceTransfersResponseSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({ balance_transfers: Type.Optional(Type.Array(TransferBalanceResponseSchema)) }),
    ),
  },
  { ref: 'ListBalanceTransfersResponse' },
)

export type ListBalanceTransfersResponse = Static<typeof ListBalanceTransfersResponseSchema>

export const TransferCreditResponseSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Credit transfer amount', examples: [123.45] }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time when the credit transfer was executed',
        examples: ['2019-03-02T16:34:49Z'],
      }),
    ),
    credit_transfer_id: Type.Optional(
      Type.String({
        description: 'Unique credit transfer ID',
        examples: ['07b5-46e1-a527-85530e625800'],
      }),
    ),
    from: Type.Optional(
      Type.String({
        description: 'Account the credit is transferred from',
        examples: ['7c9738e6'],
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description: 'Reference for the credit transfer',
        examples: ['This gets added to the audit log'],
      }),
    ),
    to: Type.Optional(
      Type.String({ description: 'Account the credit is transferred to', examples: ['ad6dc56f'] }),
    ),
  },
  { ref: 'TransferCreditResponse' },
)

export type TransferCreditResponse = Static<typeof TransferCreditResponseSchema>

export const ListCreditTransfersResponseSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({ 'credit-transfers': Type.Optional(Type.Array(TransferCreditResponseSchema)) }),
    ),
  },
  { ref: 'ListCreditTransfersResponse' },
)

export type ListCreditTransfersResponse = Static<typeof ListCreditTransfersResponseSchema>

export const ModifySubaccountRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Subaccount department B'] })),
    suspended: Type.Optional(Type.Boolean({ examples: [true] })),
    use_primary_account_balance: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'ModifySubaccountRequest' },
)

export type ModifySubaccountRequest = Static<typeof ModifySubaccountRequestSchema>

export const NewSubaccountRequestSchema = Type.Object(
  {
    name: Type.String({ maxLength: 80, examples: ['Subaccount department A'] }),
    secret: Type.Optional(Type.String({ examples: ['Password123'] })),
    use_primary_account_balance: Type.Optional(Type.Boolean({ examples: [false], default: true })),
  },
  { ref: 'NewSubaccountRequest' },
)

export type NewSubaccountRequest = Static<typeof NewSubaccountRequestSchema>

export const ShortcodeNotFoundSchema = Type.Object(
  {
    detail: Type.String({
      examples: [
        'Could not transfer number {number} from account {from} to {to} - ShortCode not found',
      ],
    }),
    instance: Type.String({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: Type.String({ examples: ['Invalid Number Transfer'] }),
    type: Type.String({
      examples: ['https://developer.nexmo.com/api-errors/subaccounts#missing-number-transfer'],
    }),
  },
  { ref: 'ShortcodeNotFound', description: 'Shortcode Not Found' },
)

export type ShortcodeNotFound = Static<typeof ShortcodeNotFoundSchema>

export const SubaccountResponseSchema = Type.Object(
  {
    api_key: Type.Optional(
      Type.String({ description: 'Unique subaccount ID.', examples: ['bbe6222f'] }),
    ),
    balance: Type.Optional(
      Type.Number({
        description:
          'Balance of the subAccount. Value is null if balance is shared with primary account.',
        examples: [100.25],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Subaccount creation date and time.',
        examples: ['2018-03-02T16:34:49Z'],
      }),
    ),
    credit_limit: Type.Optional(
      Type.Number({
        description:
          'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
        examples: [-100.25],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the subaccount.',
        examples: ['Subaccount department A'],
      }),
    ),
    primary_account_api_key: Type.Optional(
      Type.String({ description: 'Unique primary account ID.', examples: ['acc6111f'] }),
    ),
    suspended: Type.Optional(
      Type.Boolean({ description: 'Subaccount suspension status.', examples: [false] }),
    ),
    use_primary_account_balance: Type.Optional(
      Type.Boolean({
        description: 'Flag showing if balance is shared with primary account.',
        examples: [true],
      }),
    ),
  },
  { ref: 'SubaccountResponse' },
)

export type SubaccountResponse = Static<typeof SubaccountResponseSchema>

export const SubaccountCreateResponseSchema = Type.Intersect(
  [
    Type.Object({
      secret: Type.Optional(
        Type.String({ description: 'API secret of the subaccount.', examples: ['Password123'] }),
      ),
    }),
    SubaccountResponseSchema,
  ],
  { ref: 'SubaccountCreateResponse' },
)

export type SubaccountCreateResponse = Static<typeof SubaccountCreateResponseSchema>

export const SubaccountsAllResponseSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        primary_account: Type.Optional(SubaccountResponseSchema),
        subaccounts: Type.Optional(Type.Array(SubaccountResponseSchema)),
      }),
    ),
  },
  { ref: 'SubaccountsAllResponse' },
)

export type SubaccountsAllResponse = Static<typeof SubaccountsAllResponseSchema>

export const TransferBalanceOrCreditRequestSchema = Type.Object(
  {
    amount: Type.Number({ examples: ['123.45'] }),
    from: Type.String({ examples: ['7c9738e6'] }),
    reference: Type.Optional(Type.String({ examples: ['This gets added to the audit log'] })),
    to: Type.String({ examples: ['ad6dc56f'] }),
  },
  { ref: 'TransferBalanceOrCreditRequest' },
)

export type TransferBalanceOrCreditRequest = Static<typeof TransferBalanceOrCreditRequestSchema>

export const TransferNumberRequestSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ examples: ['GB'] })),
    from: Type.Optional(Type.String({ examples: ['7c9738e6'] })),
    number: Type.Optional(Type.Number({ examples: ['23507703696'] })),
    to: Type.Optional(Type.String({ examples: ['ad6dc56f'] })),
  },
  { ref: 'TransferNumberRequest' },
)

export type TransferNumberRequest = Static<typeof TransferNumberRequestSchema>

export const TransferNumberResponseSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'The two character country code in ISO 3166-1 alpha-2 format',
        examples: ['GB'],
      }),
    ),
    from: Type.Optional(
      Type.String({
        description: 'Account the number is transferred from',
        examples: ['7c9738e6'],
      }),
    ),
    number: Type.Optional(
      Type.String({ description: 'Number transfered', examples: ['235077036'] }),
    ),
    to: Type.Optional(
      Type.String({ description: 'Account the number is transferred to', examples: ['ad6dc56f'] }),
    ),
  },
  { ref: 'TransferNumberResponse' },
)

export type TransferNumberResponse = Static<typeof TransferNumberResponseSchema>

export const UnprovisionedErrorResponseSchema = Type.Object(
  {
    detail: Type.String({
      examples: ['Account acc6111f is not provisioned to access Subaccount Provisioning API'],
    }),
    instance: Type.String({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: Type.String({ examples: ['Authorisation error'] }),
    type: Type.String({ examples: ['https://developer.nexmo.com/api-errors#unprovisioned'] }),
  },
  { ref: 'UnprovisionedErrorResponse', description: 'Unprovisioned' },
)

export type UnprovisionedErrorResponse = Static<typeof UnprovisionedErrorResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AccountIdNotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              detail: Type.String({
                examples: ["API key 'acc6111f' does not exist, or you do not have access"],
              }),
              instance: Type.String({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
              title: Type.String({ examples: ['Invalid API Key'] }),
              type: Type.String({
                examples: ['https://developer.nexmo.com/api-errors#invalid-api-key'],
              }),
            },
            { description: 'Invalid API Key' },
          ),
        ),
      ),
    },
  },
  description: 'The account ID provided does not exist in our system or you do not have access',
}
export const ForbiddenErrorResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnprovisionedErrorResponseSchema)) },
  },
  description: 'Action is forbidden',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.String({
              examples: ['An internal error occurred. Please try again shortly'],
            }),
            instance: Type.String({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
            title: Type.String({ examples: ['Internal Error'] }),
            type: Type.String({
              examples: ['https://developer.nexmo.com/api-errors#internal-error'],
            }),
          }),
        ),
      ),
    },
  },
  description: 'An internal error has occurred',
}
export const NumberTransferConflictResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.String({
              examples: [
                'Could not transfer number {number} from account {from} to {to} - ShortCode is already owned by requesting account',
              ],
            }),
            instance: Type.String({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
            title: Type.String({ examples: ['Transfer Conflict'] }),
            type: Type.String({
              examples: ['https://developer.nexmo.com/api-errors/subaccounts#transfer-conflict'],
            }),
          }),
        ),
      ),
    },
  },
  description: 'Conflict',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.String({ examples: ['You did not provide correct credentials'] }),
            instance: Type.String({ examples: ['798b8f199c45014ab7b08bfe9cc1c12c'] }),
            title: Type.String({ examples: ['Invalid credentials supplied'] }),
            type: Type.String({
              examples: ['https://developer.nexmo.com/api-errors#unauthorized'],
            }),
          }),
        ),
      ),
    },
  },
  description: 'Credential is missing or invalid',
}
export const UnprocessableEntityErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.String({ examples: ['The request failed due to validation errors'] }),
            instance: Type.String({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
            invalid_parameters: Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ examples: ['use_primary_account_balance'] })),
                reason: Type.Optional(
                  Type.String({ examples: ["Should be either 'true' or 'false'"] }),
                ),
              }),
            ),
            title: Type.String({ examples: ['Bad Request'] }),
            type: Type.String({
              examples: ['https://developer.nexmo.com/api-errors/subaccounts#validation'],
            }),
          }),
        ),
      ),
    },
  },
  description: 'Validation Error',
}
