import { Elysia, t } from 'elysia'
import {
  BatchCreateFundingWalletRequestSchema,
  BatchCreateFundingWalletResponseSchema,
  CreateFundingWalletWithdrawalRequestSchema,
  CurrencySchema,
  DemoFundingTransferSchema,
  ErrorSchema,
  FeePaymentTypeSchema,
  FeeTypeSchema,
  FundingDetailSchema,
  FundingDetailPaymentTypeSchema,
  FundingDetailRoutingCodeTypeSchema,
  FundingWalletSchema,
  FundingWalletRecipientBankSchema,
  FundingWalletStatusSchema,
  FundingWalletTransferSchema,
  FundingWalletTransferDirectionSchema,
  FundingWalletTransferStatusSchema,
  ListFundingDetailsSchema,
  ListTransfersResponseSchema,
  TransferFeeSchema,
  UsdSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    BatchCreateFundingWalletRequest: BatchCreateFundingWalletRequestSchema,
    BatchCreateFundingWalletResponse: BatchCreateFundingWalletResponseSchema,
    CreateFundingWalletWithdrawalRequest: CreateFundingWalletWithdrawalRequestSchema,
    Currency: CurrencySchema,
    DemoFundingTransfer: DemoFundingTransferSchema,
    Error: ErrorSchema,
    FeePaymentType: FeePaymentTypeSchema,
    FeeType: FeeTypeSchema,
    FundingDetail: FundingDetailSchema,
    FundingDetailPaymentType: FundingDetailPaymentTypeSchema,
    FundingDetailRoutingCodeType: FundingDetailRoutingCodeTypeSchema,
    FundingWallet: FundingWalletSchema,
    FundingWalletRecipientBank: FundingWalletRecipientBankSchema,
    FundingWalletStatus: FundingWalletStatusSchema,
    FundingWalletTransfer: FundingWalletTransferSchema,
    FundingWalletTransferDirection: FundingWalletTransferDirectionSchema,
    FundingWalletTransferStatus: FundingWalletTransferStatusSchema,
    ListFundingDetails: ListFundingDetailsSchema,
    ListTransfersResponse: ListTransfersResponseSchema,
    TransferFee: TransferFeeSchema,
    Usd: UsdSchema,
  })
  .get('/v1beta/accounts/:account_id/funding_wallet', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.getFundingWalletParams,
    response: { 200: 'FundingWallet', default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding wallet',
      description:
        'Returns the funding wallet for the specified account. Responds with 404 if the account has not been onboarded to funding wallets or a wallet has not been created.',
      operationId: 'getFundingWallet',
    },
  })
  .post('/v1beta/accounts/:account_id/funding_wallet', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.createFundingWalletParams,
    response: { 200: 'FundingWallet', default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Creates a funding wallet',
      description:
        'Creates a funding wallet for the specified account. The request is rejected if the account already has a funding wallet.',
      operationId: 'createFundingWallet',
    },
  })
  .get('/v1beta/accounts/:account_id/funding_wallet/funding_details', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.listFundingDetailsParams,
    query: V1betaModel.listFundingDetailsQuery,
    response: { 200: V1betaModel.listFundingDetailsResponse200, default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding details',
      description:
        'Returns a list of funding details if it exists. Query parameters must be passed to create a new funding details object if none exist.',
      operationId: 'listFundingDetails',
    },
  })
  .get('/v1beta/accounts/:account_id/funding_wallet/recipient_bank', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.getFundingWalletRecipientBankParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Retrieve recipient bank',
      description:
        "Returns the recipient bank registered against the specified account's funding wallet. Responds with 404 if no recipient bank has been registered for the account.",
      operationId: 'getFundingWalletRecipientBank',
    },
  })
  .post('/v1beta/accounts/:account_id/funding_wallet/recipient_bank', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.createFundingWalletRecipientBankParams,
    body: V1betaModel.createFundingWalletRecipientBankBody,
    response: { 200: 'FundingWalletRecipientBank', default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Create a recipient bank',
      description:
        'Creates a new recipient bank. Returns the new recipient bank entity on success. entity.',
      operationId: 'createFundingWalletRecipientBank',
    },
  })
  .delete('/v1beta/accounts/:account_id/funding_wallet/recipient_bank', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.deleteFundingWalletRecipientBankParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Delete a recipient bank',
      description: 'deletes a recipient bank.',
      operationId: 'deleteFundingWalletRecipientBank',
    },
  })
  .get('/v1beta/accounts/:account_id/funding_wallet/transfers', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.getFundingWalletTransfersParams,
    response: { 200: 'ListTransfersResponse', default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding wallet transfers',
      description:
        'Returns all funding wallet transfers (deposits and withdrawals) associated with the specified account.',
      operationId: 'getFundingWalletTransfers',
    },
  })
  .get('/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.getFundingWalletTransferByIDParams,
    response: { 200: 'FundingWalletTransfer', 404: t.Void(), default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding wallet transfer by ID',
      description:
        'Returns a single funding wallet transfer for the specified account by `transfer_id`. Responds with 404 if no matching transfer exists for the account.',
      operationId: 'getFundingWalletTransferByID',
    },
  })
  .post('/v1beta/accounts/:account_id/funding_wallet/withdrawal', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.createFundingWalletWithdrawalParams,
    body: 'CreateFundingWalletWithdrawalRequest',
    response: { 200: 'FundingWalletTransfer', default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Create a withdrawal',
      description: 'Creates a withdrawal',
      operationId: 'createFundingWalletWithdrawal',
    },
  })
  .post('/v1beta/accounts/funding_wallet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchCreateFundingWalletRequest',
    response: { 200: 'BatchCreateFundingWalletResponse', default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Batch create funding wallets',
      description:
        'Creates funding wallets for a list of accounts in a single request. Every `account_id` in the request must belong to your firm, and the request is rejected if a funding wallet already exists for any of the supplied accounts.',
      operationId: 'batchCreateFundingWallets',
    },
  })
  .post('/v1beta/demo/banking/funding', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DemoFundingTransfer',
    response: { 200: 'DemoFundingTransfer', default: 'Error' },
    detail: {
      tags: ['Funding Wallets'],
      summary: 'Create sandbox deposit transfer',
      description:
        "Simulates an inbound deposit into an account's funding wallet for end-to-end testing of the deposit flow.\n\nThe transfer can only credit accounts that belong to your firm. Available in non-production (sandbox) environments only.",
      operationId: 'demoDepositFunding',
    },
  })
