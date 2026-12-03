import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FundingWalletSchema)),
            },
          },
          description: 'funding wallet',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Retrieve funding wallet',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FundingWalletSchema)),
            },
          },
          description: 'funding wallet',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Creates a funding wallet',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
          description: 'list of wallets',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Retrieve funding details',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
          currency: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Retrieve recipient bank',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(FundingWalletRecipientBankSchema)),
            },
          },
          description: 'Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Create a recipient bank',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_number: Schema.String.annotate({ description: 'Bank account number.' }),
          account_type: Schema.optionalKey(
            Schema.Literals(['checking', 'savings']).annotate({
              description: 'Bank account type.',
            }),
          ),
          bank_account_holder_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Bank account holder's name." }),
          ),
          bank_country: Schema.String.annotate({
            description:
              "Two-letter code for the country in which the beneficiary's bank account is held.",
          }),
          bank_name: Schema.String,
          bic_swift: Schema.optionalKey(Schema.String.annotate({ description: 'BIC/SWIFT code' })),
          city: Schema.String.annotate({ description: 'City' }),
          currency: Schema.String.annotate({
            description:
              "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
          }),
          iban: Schema.optionalKey(Schema.String.annotate({ description: 'IBAN code' })),
          postal_code: Schema.optionalKey(Schema.String.annotate({ description: 'Postal code' })),
          routing_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
            }),
          ),
          routing_code_type: Schema.optionalKey(
            Schema.Literals([
              'sort_code',
              'aba',
              'bsb_code',
              'institution_no',
              'bank_code',
              'branch_code',
              'clabe',
              'cnaps',
              'ifsc',
            ]).annotate({
              description:
                'Local payment routing system. If supplied, routing_code should also be supplied.',
            }),
          ),
          state_or_province: Schema.optionalKey(
            Schema.String.annotate({ description: 'State or province.' }),
          ),
          street_address: Schema.String.annotate({ description: 'First line of address.' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Delete a recipient bank',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ListTransfersResponseSchema)),
            },
          },
          description: 'transfers',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Retrieve funding wallet transfers',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(FundingWalletTransferSchema)),
            },
          },
          description: 'transfer response if found',
        },
        '404': { description: 'error response if transfer is not found' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Retrieve funding wallet transfer by ID',
      tags: ['Funding Wallets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, transfer_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(FundingWalletTransferSchema)),
            },
          },
          description: 'Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Create a withdrawal',
      tags: ['Funding Wallets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateFundingWalletWithdrawalRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BatchCreateFundingWalletResponseSchema)),
            },
          },
          description: 'Funding wallets',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Batch create funding wallets',
      tags: ['Funding Wallets'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchCreateFundingWalletRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DemoFundingTransferSchema)),
            },
          },
          description: 'Demo deposit funding transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Create sandbox deposit transfer',
      tags: ['Funding Wallets'],
    }),
    validator('json', Schema.toStandardSchemaV1(DemoFundingTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
