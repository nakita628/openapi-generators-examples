import { Elysia, t } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  AccountAssetsSchema,
  AccountBalanceSchema,
  AccountBaseSchema,
  AccountSubtypeSchema,
  AccountTypeSchema,
  AddressSchema,
  AddressDataSchema,
  AssetReportSchema,
  AssetReportAddOnsSchema,
  AssetReportAuditCopyCreateRequestSchema,
  AssetReportAuditCopyCreateResponseSchema,
  AssetReportAuditCopyGetRequestSchema,
  AssetReportAuditCopyRemoveRequestSchema,
  AssetReportAuditCopyRemoveResponseSchema,
  AssetReportCreateRequestSchema,
  AssetReportCreateRequestOptionsSchema,
  AssetReportCreateResponseSchema,
  AssetReportFilterRequestSchema,
  AssetReportFilterResponseSchema,
  AssetReportGetRequestSchema,
  AssetReportGetRequestOptionsSchema,
  AssetReportGetResponseSchema,
  AssetReportIdSchema,
  AssetReportItemSchema,
  AssetReportPDFGetRequestSchema,
  AssetReportPDFGetRequestOptionsSchema,
  AssetReportRefreshAssetReportTokenSchema,
  AssetReportRefreshRequestSchema,
  AssetReportRefreshRequestOptionsSchema,
  AssetReportRefreshResponseSchema,
  AssetReportRemoveRequestSchema,
  AssetReportRemoveResponseSchema,
  AssetReportTokenSchema,
  AssetReportTransactionSchema,
  AssetReportUserSchema,
  CauseSchema,
  CreditCategorySchema,
  EmailSchema,
  FreddieReportTypeSchema,
  HistoricalBalanceSchema,
  ItemIdSchema,
  LocationSchema,
  OwnerSchema,
  OwnershipTypeSchema,
  PaymentMetaSchema,
  PhoneNumberSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
  TransactionBaseSchema,
  WarningSchema,
} from '../../components/schemas'
import { AssetReportModel } from './model'

export const assetReport = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    AccountAssets: AccountAssetsSchema,
    AccountBalance: AccountBalanceSchema,
    AccountBase: AccountBaseSchema,
    AccountSubtype: AccountSubtypeSchema,
    AccountType: AccountTypeSchema,
    Address: AddressSchema,
    AddressData: AddressDataSchema,
    AssetReport: AssetReportSchema,
    AssetReportAddOns: AssetReportAddOnsSchema,
    AssetReportAuditCopyCreateRequest: AssetReportAuditCopyCreateRequestSchema,
    AssetReportAuditCopyCreateResponse: AssetReportAuditCopyCreateResponseSchema,
    AssetReportAuditCopyGetRequest: AssetReportAuditCopyGetRequestSchema,
    AssetReportAuditCopyRemoveRequest: AssetReportAuditCopyRemoveRequestSchema,
    AssetReportAuditCopyRemoveResponse: AssetReportAuditCopyRemoveResponseSchema,
    AssetReportCreateRequest: AssetReportCreateRequestSchema,
    AssetReportCreateRequestOptions: AssetReportCreateRequestOptionsSchema,
    AssetReportCreateResponse: AssetReportCreateResponseSchema,
    AssetReportFilterRequest: AssetReportFilterRequestSchema,
    AssetReportFilterResponse: AssetReportFilterResponseSchema,
    AssetReportGetRequest: AssetReportGetRequestSchema,
    AssetReportGetRequestOptions: AssetReportGetRequestOptionsSchema,
    AssetReportGetResponse: AssetReportGetResponseSchema,
    AssetReportId: AssetReportIdSchema,
    AssetReportItem: AssetReportItemSchema,
    AssetReportPDFGetRequest: AssetReportPDFGetRequestSchema,
    AssetReportPDFGetRequestOptions: AssetReportPDFGetRequestOptionsSchema,
    AssetReportRefreshAssetReportToken: AssetReportRefreshAssetReportTokenSchema,
    AssetReportRefreshRequest: AssetReportRefreshRequestSchema,
    AssetReportRefreshRequestOptions: AssetReportRefreshRequestOptionsSchema,
    AssetReportRefreshResponse: AssetReportRefreshResponseSchema,
    AssetReportRemoveRequest: AssetReportRemoveRequestSchema,
    AssetReportRemoveResponse: AssetReportRemoveResponseSchema,
    AssetReportToken: AssetReportTokenSchema,
    AssetReportTransaction: AssetReportTransactionSchema,
    AssetReportUser: AssetReportUserSchema,
    Cause: CauseSchema,
    CreditCategory: CreditCategorySchema,
    Email: EmailSchema,
    FreddieReportType: FreddieReportTypeSchema,
    HistoricalBalance: HistoricalBalanceSchema,
    ItemId: ItemIdSchema,
    Location: LocationSchema,
    Owner: OwnerSchema,
    OwnershipType: OwnershipTypeSchema,
    PaymentMeta: PaymentMetaSchema,
    PhoneNumber: PhoneNumberSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
    TransactionBase: TransactionBaseSchema,
    Warning: WarningSchema,
  })
  .post('/asset_report/audit_copy/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportAuditCopyCreateRequest',
    response: { 200: 'AssetReportAuditCopyCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create Asset Report Audit Copy',
      description:
        'Plaid can provide an Audit Copy of any Asset Report directly to a participating third party on your behalf. For example, Plaid can supply an Audit Copy directly to Fannie Mae on your behalf if you participate in the Day 1 Certainty™ program. An Audit Copy contains the same underlying data as the Asset Report.\n\nTo grant access to an Audit Copy, use the `/asset_report/audit_copy/create` endpoint to create an `audit_copy_token` and then pass that token to the third party who needs access. Each third party has its own `auditor_id`, for example `fannie_mae`. You’ll need to create a separate Audit Copy for each third party to whom you want to grant access to the Report.',
      operationId: 'assetReportAuditCopyCreate',
    },
  })
  .post('/asset_report/audit_copy/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportAuditCopyGetRequest',
    response: { 200: 'AssetReportGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve an Asset Report Audit Copy',
      description:
        '`/asset_report/audit_copy/get` allows auditors to get a copy of an Asset Report that was previously shared via the `/asset_report/audit_copy/create` endpoint.  The caller of `/asset_report/audit_copy/create` must provide the `audit_copy_token` to the auditor.  This token can then be used to call `/asset_report/audit_copy/create`.',
      operationId: 'assetReportAuditCopyGet',
    },
  })
  .post('/asset_report/audit_copy/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportAuditCopyRemoveRequest',
    response: { 200: 'AssetReportAuditCopyRemoveResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Remove Asset Report Audit Copy',
      description:
        'The `/asset_report/audit_copy/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Asset Report, the Asset Report itself and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
      operationId: 'assetReportAuditCopyRemove',
    },
  })
  .post('/asset_report/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportCreateRequest',
    response: { 200: 'AssetReportCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create an Asset Report',
      description:
        'The `/asset_report/create` endpoint initiates the process of creating an Asset Report, which can then be retrieved by passing the `asset_report_token` return value to the `/asset_report/get` or `/asset_report/pdf/get` endpoints.\n\nThe Asset Report takes some time to be created and is not available immediately after calling `/asset_report/create`. When the Asset Report is ready to be retrieved using `/asset_report/get` or `/asset_report/pdf/get`, Plaid will fire a `PRODUCT_READY` webhook. For full details of the webhook schema, see [Asset Report webhooks](https://plaid.com/docs/api/products/assets/#webhooks).\n\nThe `/asset_report/create` endpoint creates an Asset Report at a moment in time. Asset Reports are immutable. To get an updated Asset Report, use the `/asset_report/refresh` endpoint.',
      operationId: 'assetReportCreate',
    },
  })
  .post('/asset_report/filter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportFilterRequest',
    response: { 200: 'AssetReportFilterResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Filter Asset Report',
      description:
        "By default, an Asset Report will contain all of the accounts on a given Item. In some cases, you may not want the Asset Report to contain all accounts. For example, you might have the end user choose which accounts are relevant in Link using the Account Select view, which you can enable in the dashboard. Or, you might always exclude certain account types or subtypes, which you can identify by using the `/accounts/get` endpoint. To narrow an Asset Report to only a subset of accounts, use the `/asset_report/filter` endpoint.\n\nTo exclude certain Accounts from an Asset Report, first use the `/asset_report/create` endpoint to create the report, then send the `asset_report_token` along with a list of `account_ids` to exclude to the `/asset_report/filter` endpoint, to create a new Asset Report which contains only a subset of the original Asset Report's data.\n\nBecause Asset Reports are immutable, calling `/asset_report/filter` does not alter the original Asset Report in any way; rather, `/asset_report/filter` creates a new Asset Report with a new token and id. Asset Reports created via `/asset_report/filter` do not contain new Asset data, and are not billed.\n\nPlaid will fire a [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook once generation of the filtered Asset Report has completed.",
      operationId: 'assetReportFilter',
    },
  })
  .post('/asset_report/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportGetRequest',
    response: { 200: 'AssetReportGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve an Asset Report',
      description:
        'The `/asset_report/get` endpoint retrieves the Asset Report in JSON format. Before calling `/asset_report/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nBy default, an Asset Report includes transaction descriptions as returned by the bank, as opposed to parsed and categorized by Plaid. You can also receive cleaned and categorized transactions, as well as additional insights like merchant name or location information. We call this an Asset Report with Insights. An Asset Report with Insights provides transaction category, location, and merchant information in addition to the transaction strings provided in a standard Asset Report.\n\nTo retrieve an Asset Report with Insights, call the `/asset_report/get` endpoint with `include_insights` set to `true`.',
      operationId: 'assetReportGet',
    },
  })
  .post('/asset_report/pdf/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportPDFGetRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a PDF Asset Report',
      description:
        'The `/asset_report/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/asset_report/pdf/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nThe response to `/asset_report/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
      operationId: 'assetReportPdfGet',
    },
  })
  .post('/asset_report/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportRefreshRequest',
    response: { 200: 'AssetReportRefreshResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Refresh an Asset Report',
      description:
        'An Asset Report is an immutable snapshot of a user\'s assets. In order to "refresh" an Asset Report you created previously, you can use the `/asset_report/refresh` endpoint to create a new Asset Report based on the old one, but with the most recent data available.\n\nThe new Asset Report will contain the same Items as the original Report, as well as the same filters applied by any call to `/asset_report/filter`. By default, the new Asset Report will also use the same parameters you submitted with your original `/asset_report/create` request, but the original `days_requested` value and the values of any parameters in the `options` object can be overridden with new values. To change these arguments, simply supply new values for them in your request to `/asset_report/refresh`. Submit an empty string ("") for any previously-populated fields you would like set as empty.',
      operationId: 'assetReportRefresh',
    },
  })
  .post('/asset_report/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetReportRemoveRequest',
    response: { 200: 'AssetReportRemoveResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Delete an Asset Report',
      description:
        'The `/item/remove` endpoint allows you to invalidate an `access_token`, meaning you will not be able to create new Asset Reports with it. Removing an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove them specifically.\n\nThe `/asset_report/remove` endpoint allows you to remove an Asset Report. Removing an Asset Report invalidates its `asset_report_token`, meaning you will no longer be able to use it to access Report data or create new Audit Copies. Removing an Asset Report does not affect the underlying Items, but does invalidate any `audit_copy_tokens` associated with the Asset Report.',
      operationId: 'assetReportRemove',
    },
  })
