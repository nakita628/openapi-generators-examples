import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchCreateFundingWalletRequestSchema,
  BatchCreateFundingWalletResponseSchema,
  CreateFundingWalletWithdrawalRequestSchema,
  DemoFundingTransferSchema,
  ErrorSchema,
  FundingDetailPaymentTypeSchema,
  FundingWalletSchema,
  FundingWalletRecipientBankSchema,
  FundingWalletTransferSchema,
  ListTransfersResponseSchema,
} from '../components'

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

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts/:account_id/funding_wallet',
    describeRoute({
      description:
        'Returns the funding wallet for the specified account. Responds with 404 if the account has not been onboarded to funding wallets or a wallet has not been created.',
      operationId: 'getFundingWallet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FundingWalletSchema)) },
          },
          description: 'funding wallet',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Retrieve funding wallet',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet',
    describeRoute({
      description:
        'Creates a funding wallet for the specified account. The request is rejected if the account already has a funding wallet.',
      operationId: 'createFundingWallet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FundingWalletSchema)) },
          },
          description: 'funding wallet',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Creates a funding wallet',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/funding_details',
    describeRoute({
      description:
        'Returns a list of funding details if it exists. Query parameters must be passed to create a new funding details object if none exist.',
      operationId: 'listFundingDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
          description: 'list of wallets',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Retrieve funding details',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          payment_type: Type.Optional(FundingDetailPaymentTypeSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    describeRoute({
      description:
        "Returns the recipient bank registered against the specified account's funding wallet. Responds with 404 if no recipient bank has been registered for the account.",
      operationId: 'getFundingWalletRecipientBank',
      responses: {
        '200': { description: 'recipient bank' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error response.',
        },
      },
      summary: 'Retrieve recipient bank',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    describeRoute({
      description:
        'Creates a new recipient bank. Returns the new recipient bank entity on success. entity.',
      operationId: 'createFundingWalletRecipientBank',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FundingWalletRecipientBankSchema)),
            },
          },
          description: 'Success.',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Create a recipient bank',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          account_number: Type.String({ description: 'Bank account number.' }),
          account_type: Type.Optional(
            Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
              description: 'Bank account type.',
            }),
          ),
          bank_account_holder_name: Type.Optional(
            Type.String({ description: "Bank account holder's name." }),
          ),
          bank_country: Type.String({
            description:
              "Two-letter code for the country in which the beneficiary's bank account is held.",
          }),
          bank_name: Type.String(),
          bic_swift: Type.Optional(Type.String({ description: 'BIC/SWIFT code' })),
          city: Type.String({ description: 'City' }),
          currency: Type.String({
            description:
              "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
          }),
          iban: Type.Optional(Type.String({ description: 'IBAN code' })),
          postal_code: Type.Optional(Type.String({ description: 'Postal code' })),
          routing_code: Type.Optional(
            Type.String({
              description:
                'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
            }),
          ),
          routing_code_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('sort_code'),
                Type.Literal('aba'),
                Type.Literal('bsb_code'),
                Type.Literal('institution_no'),
                Type.Literal('bank_code'),
                Type.Literal('branch_code'),
                Type.Literal('clabe'),
                Type.Literal('cnaps'),
                Type.Literal('ifsc'),
              ],
              {
                description:
                  'Local payment routing system. If supplied, routing_code should also be supplied.',
              },
            ),
          ),
          state_or_province: Type.Optional(Type.String({ description: 'State or province.' })),
          street_address: Type.String({ description: 'First line of address.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    describeRoute({
      description: 'deletes a recipient bank.',
      operationId: 'deleteFundingWalletRecipientBank',
      responses: {
        '200': { description: 'recipient bank' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error response.',
        },
      },
      summary: 'Delete a recipient bank',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers',
    describeRoute({
      description:
        'Returns all funding wallet transfers (deposits and withdrawals) associated with the specified account.',
      operationId: 'getFundingWalletTransfers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTransfersResponseSchema)),
            },
          },
          description: 'transfers',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Retrieve funding wallet transfers',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id',
    describeRoute({
      description:
        'Returns a single funding wallet transfer for the specified account by `transfer_id`. Responds with 404 if no matching transfer exists for the account.',
      operationId: 'getFundingWalletTransferByID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FundingWalletTransferSchema)),
            },
          },
          description: 'transfer response if found',
        },
        '404': { description: 'error response if transfer is not found' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Retrieve funding wallet transfer by ID',
      tags: ['Funding Wallets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_id: Type.String(), transfer_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal',
    describeRoute({
      description: 'Creates a withdrawal',
      operationId: 'createFundingWalletWithdrawal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FundingWalletTransferSchema)),
            },
          },
          description: 'Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error response.',
        },
      },
      summary: 'Create a withdrawal',
      tags: ['Funding Wallets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateFundingWalletWithdrawalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/funding_wallet',
    describeRoute({
      description:
        'Creates funding wallets for a list of accounts in a single request. Every `account_id` in the request must belong to your firm, and the request is rejected if a funding wallet already exists for any of the supplied accounts.',
      operationId: 'batchCreateFundingWallets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchCreateFundingWalletResponseSchema)),
            },
          },
          description: 'Funding wallets',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error response.',
        },
      },
      summary: 'Batch create funding wallets',
      tags: ['Funding Wallets'],
    }),
    validator('json', toStandardSchemaV1(BatchCreateFundingWalletRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/demo/banking/funding',
    describeRoute({
      description:
        "Simulates an inbound deposit into an account's funding wallet for end-to-end testing of the deposit flow.\n\nThe transfer can only credit accounts that belong to your firm. Available in non-production (sandbox) environments only.",
      operationId: 'demoDepositFunding',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DemoFundingTransferSchema)) },
          },
          description: 'Demo deposit funding transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error response.',
        },
      },
      summary: 'Create sandbox deposit transfer',
      tags: ['Funding Wallets'],
    }),
    validator('json', toStandardSchemaV1(DemoFundingTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
