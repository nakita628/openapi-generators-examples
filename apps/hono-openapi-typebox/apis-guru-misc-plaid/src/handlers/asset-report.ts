import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssetReportAuditCopyCreateRequestSchema,
  AssetReportAuditCopyCreateResponseSchema,
  AssetReportAuditCopyGetRequestSchema,
  AssetReportAuditCopyRemoveRequestSchema,
  AssetReportAuditCopyRemoveResponseSchema,
  AssetReportCreateRequestSchema,
  AssetReportCreateResponseSchema,
  AssetReportFilterRequestSchema,
  AssetReportFilterResponseSchema,
  AssetReportGetRequestSchema,
  AssetReportGetResponseSchema,
  AssetReportPDFGetRequestSchema,
  AssetReportPDFGetResponseSchema,
  AssetReportRefreshRequestSchema,
  AssetReportRefreshResponseSchema,
  AssetReportRemoveRequestSchema,
  AssetReportRemoveResponseSchema,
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

export const assetReportHandler = new Hono()
  .post(
    '/asset_report/audit_copy/create',
    describeRoute({
      description:
        'Plaid can provide an Audit Copy of any Asset Report directly to a participating third party on your behalf. For example, Plaid can supply an Audit Copy directly to Fannie Mae on your behalf if you participate in the Day 1 Certainty™ program. An Audit Copy contains the same underlying data as the Asset Report.\n\nTo grant access to an Audit Copy, use the `/asset_report/audit_copy/create` endpoint to create an `audit_copy_token` and then pass that token to the third party who needs access. Each third party has its own `auditor_id`, for example `fannie_mae`. You’ll need to create a separate Audit Copy for each third party to whom you want to grant access to the Report.',
      externalDocs: { url: '/api/products/assets/#asset_reportaudit_copycreate' },
      operationId: 'assetReportAuditCopyCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    audit_copy_token: 'a-sandbox-3TAU2CWVYBDVRHUCAAAI27ULU4',
                    request_id: 'Iam3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AssetReportAuditCopyCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Asset Report Audit Copy',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportAuditCopyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/get',
    describeRoute({
      description:
        '`/asset_report/audit_copy/get` allows auditors to get a copy of an Asset Report that was previously shared via the `/asset_report/audit_copy/create` endpoint.  The caller of `/asset_report/audit_copy/create` must provide the `audit_copy_token` to the auditor.  This token can then be used to call `/asset_report/audit_copy/create`.',
      externalDocs: { url: '/none/' },
      operationId: 'assetReportAuditCopyGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve an Asset Report Audit Copy',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportAuditCopyGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/remove',
    describeRoute({
      description:
        'The `/asset_report/audit_copy/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Asset Report, the Asset Report itself and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
      externalDocs: { url: '/api/products/assets/#asset_reportaudit_copyremove' },
      operationId: 'assetReportAuditCopyRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { removed: true, request_id: 'm8MDnv9okwxFNBV' } },
              },
              schema: resolver(toStandardSchemaV1(AssetReportAuditCopyRemoveResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Remove Asset Report Audit Copy',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportAuditCopyRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/create',
    describeRoute({
      description:
        'The `/asset_report/create` endpoint initiates the process of creating an Asset Report, which can then be retrieved by passing the `asset_report_token` return value to the `/asset_report/get` or `/asset_report/pdf/get` endpoints.\n\nThe Asset Report takes some time to be created and is not available immediately after calling `/asset_report/create`. When the Asset Report is ready to be retrieved using `/asset_report/get` or `/asset_report/pdf/get`, Plaid will fire a `PRODUCT_READY` webhook. For full details of the webhook schema, see [Asset Report webhooks](https://plaid.com/docs/api/products/assets/#webhooks).\n\nThe `/asset_report/create` endpoint creates an Asset Report at a moment in time. Asset Reports are immutable. To get an updated Asset Report, use the `/asset_report/refresh` endpoint.',
      externalDocs: { url: '/api/products/assets/#asset_reportcreate' },
      operationId: 'assetReportCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    asset_report_id: '1f414183-220c-44f5-b0c8-bc0e6d4053bb',
                    asset_report_token: 'assets-sandbox-6f12f5bb-22dd-4855-b918-f47ec439198a',
                    request_id: 'Iam3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AssetReportCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create an Asset Report',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/filter',
    describeRoute({
      description:
        "By default, an Asset Report will contain all of the accounts on a given Item. In some cases, you may not want the Asset Report to contain all accounts. For example, you might have the end user choose which accounts are relevant in Link using the Account Select view, which you can enable in the dashboard. Or, you might always exclude certain account types or subtypes, which you can identify by using the `/accounts/get` endpoint. To narrow an Asset Report to only a subset of accounts, use the `/asset_report/filter` endpoint.\n\nTo exclude certain Accounts from an Asset Report, first use the `/asset_report/create` endpoint to create the report, then send the `asset_report_token` along with a list of `account_ids` to exclude to the `/asset_report/filter` endpoint, to create a new Asset Report which contains only a subset of the original Asset Report's data.\n\nBecause Asset Reports are immutable, calling `/asset_report/filter` does not alter the original Asset Report in any way; rather, `/asset_report/filter` creates a new Asset Report with a new token and id. Asset Reports created via `/asset_report/filter` do not contain new Asset data, and are not billed.\n\nPlaid will fire a [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook once generation of the filtered Asset Report has completed.",
      externalDocs: { url: '/api/products/assets/#asset_reportfilter' },
      operationId: 'assetReportFilter',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    asset_report_id: 'fdc09207-0cef-4d88-b5eb-0d970758ebd9',
                    asset_report_token: 'assets-sandbox-bc410c6a-4653-4c75-985c-e757c3497c5c',
                    request_id: 'qEg07',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AssetReportFilterResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Filter Asset Report',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportFilterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/get',
    describeRoute({
      description:
        'The `/asset_report/get` endpoint retrieves the Asset Report in JSON format. Before calling `/asset_report/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nBy default, an Asset Report includes transaction descriptions as returned by the bank, as opposed to parsed and categorized by Plaid. You can also receive cleaned and categorized transactions, as well as additional insights like merchant name or location information. We call this an Asset Report with Insights. An Asset Report with Insights provides transaction category, location, and merchant information in addition to the transaction strings provided in a standard Asset Report.\n\nTo retrieve an Asset Report with Insights, call the `/asset_report/get` endpoint with `include_insights` set to `true`.',
      externalDocs: { url: '/api/products/assets/#asset_reportget' },
      operationId: 'assetReportGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    report: {
                      asset_report_id: 'bf3a0490-344c-4620-a219-2693162e4b1d',
                      client_report_id: '123abc',
                      date_generated: '2020-06-05T22:47:53Z',
                      days_requested: 3,
                      items: [
                        {
                          accounts: [
                            {
                              account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                              balances: {
                                available: 200,
                                current: 210,
                                iso_currency_code: 'USD',
                                limit: null,
                                unofficial_currency_code: null,
                              },
                              days_available: 3,
                              historical_balances: [
                                {
                                  current: 210,
                                  date: '2020-06-04',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 210,
                                  date: '2020-06-03',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 210,
                                  date: '2020-06-02',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              mask: '1111',
                              name: 'Plaid Saving',
                              official_name: 'Plaid Silver Standard 0.1% Interest Saving',
                              owners: [
                                {
                                  addresses: [
                                    {
                                      data: {
                                        city: 'Malakoff',
                                        country: 'US',
                                        postal_code: '14236',
                                        region: 'NY',
                                        street: '2992 Cameron Road',
                                      },
                                      primary: true,
                                    },
                                    {
                                      data: {
                                        city: 'San Matias',
                                        country: 'US',
                                        postal_code: '93405-2255',
                                        region: 'CA',
                                        street: '2493 Leisure Lane',
                                      },
                                      primary: false,
                                    },
                                  ],
                                  emails: [
                                    {
                                      data: 'accountholder0@example.com',
                                      primary: true,
                                      type: 'primary',
                                    },
                                    {
                                      data: 'accountholder1@example.com',
                                      primary: false,
                                      type: 'secondary',
                                    },
                                    {
                                      data: 'extraordinarily.long.email.username.123456@reallylonghostname.com',
                                      primary: false,
                                      type: 'other',
                                    },
                                  ],
                                  names: ['Alberta Bobbeth Charleson'],
                                  phone_numbers: [
                                    { data: '1112223333', primary: false, type: 'home' },
                                    { data: '1112224444', primary: false, type: 'work' },
                                    { data: '1112225555', primary: false, type: 'mobile' },
                                  ],
                                },
                              ],
                              ownership_type: null,
                              subtype: 'savings',
                              transactions: [],
                              type: 'depository',
                            },
                            {
                              account_id: 'BxBXxLj1m4HMXBm9WZJyUg9XLd4rKEhw8Pb1J',
                              balances: {
                                available: null,
                                current: 56302.06,
                                iso_currency_code: 'USD',
                                limit: null,
                                unofficial_currency_code: null,
                              },
                              days_available: 3,
                              historical_balances: [],
                              mask: '8888',
                              name: 'Plaid Mortgage',
                              official_name: null,
                              owners: [
                                {
                                  addresses: [
                                    {
                                      data: {
                                        city: 'Malakoff',
                                        country: 'US',
                                        postal_code: '14236',
                                        region: 'NY',
                                        street: '2992 Cameron Road',
                                      },
                                      primary: true,
                                    },
                                    {
                                      data: {
                                        city: 'San Matias',
                                        country: 'US',
                                        postal_code: '93405-2255',
                                        region: 'CA',
                                        street: '2493 Leisure Lane',
                                      },
                                      primary: false,
                                    },
                                  ],
                                  emails: [
                                    {
                                      data: 'accountholder0@example.com',
                                      primary: true,
                                      type: 'primary',
                                    },
                                    {
                                      data: 'accountholder1@example.com',
                                      primary: false,
                                      type: 'secondary',
                                    },
                                    {
                                      data: 'extraordinarily.long.email.username.123456@reallylonghostname.com',
                                      primary: false,
                                      type: 'other',
                                    },
                                  ],
                                  names: ['Alberta Bobbeth Charleson'],
                                  phone_numbers: [
                                    { data: '1112223333', primary: false, type: 'home' },
                                    { data: '1112224444', primary: false, type: 'work' },
                                    { data: '1112225555', primary: false, type: 'mobile' },
                                  ],
                                },
                              ],
                              ownership_type: null,
                              subtype: 'mortgage',
                              transactions: [],
                              type: 'loan',
                            },
                            {
                              account_id: 'dVzbVMLjrxTnLjX4G66XUp5GLklm4oiZy88yK',
                              balances: {
                                available: null,
                                current: 410,
                                iso_currency_code: 'USD',
                                limit: null,
                                unofficial_currency_code: null,
                              },
                              days_available: 3,
                              historical_balances: [
                                {
                                  current: 410,
                                  date: '2020-06-04',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 410,
                                  date: '2020-06-03',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 410,
                                  date: '2020-06-02',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              mask: '3333',
                              name: 'Plaid Credit Card',
                              official_name: 'Plaid Diamond 12.5% APR Interest Credit Card',
                              owners: [
                                {
                                  addresses: [
                                    {
                                      data: {
                                        city: 'Malakoff',
                                        country: 'US',
                                        postal_code: '14236',
                                        region: 'NY',
                                        street: '2992 Cameron Road',
                                      },
                                      primary: true,
                                    },
                                    {
                                      data: {
                                        city: 'San Matias',
                                        country: 'US',
                                        postal_code: '93405-2255',
                                        region: 'CA',
                                        street: '2493 Leisure Lane',
                                      },
                                      primary: false,
                                    },
                                  ],
                                  emails: [
                                    {
                                      data: 'accountholder0@example.com',
                                      primary: true,
                                      type: 'primary',
                                    },
                                    {
                                      data: 'accountholder1@example.com',
                                      primary: false,
                                      type: 'secondary',
                                    },
                                    {
                                      data: 'extraordinarily.long.email.username.123456@reallylonghostname.com',
                                      primary: false,
                                      type: 'other',
                                    },
                                  ],
                                  names: ['Alberta Bobbeth Charleson'],
                                  phone_numbers: [
                                    { data: '1112223333', primary: false, type: 'home' },
                                    { data: '1112224444', primary: false, type: 'work' },
                                    { data: '1112225555', primary: false, type: 'mobile' },
                                  ],
                                },
                              ],
                              ownership_type: null,
                              subtype: 'credit card',
                              transactions: [],
                              type: 'credit',
                            },
                          ],
                          date_last_updated: '2020-06-05T22:47:52Z',
                          institution_id: 'ins_3',
                          institution_name: 'Chase',
                          item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                        },
                      ],
                      user: {
                        client_user_id: '123456789',
                        email: 'accountholder0@example.com',
                        first_name: 'Alberta',
                        last_name: 'Charleson',
                        middle_name: 'Bobbeth',
                        phone_number: '111-222-3333',
                        ssn: '123-45-6789',
                      },
                    },
                    request_id: 'eYupqX1mZkEuQRx',
                    warnings: [],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AssetReportGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve an Asset Report',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/pdf/get',
    describeRoute({
      description:
        'The `/asset_report/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/asset_report/pdf/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nThe response to `/asset_report/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
      externalDocs: { url: '/api/products/assets/#asset_reportpdfget' },
      operationId: 'assetReportPdfGet',
      responses: {
        '200': {
          content: {
            'application/pdf': {
              schema: resolver(toStandardSchemaV1(AssetReportPDFGetResponseSchema)),
            },
          },
          description: 'A PDF of the Asset Report',
        },
      },
      summary: 'Retrieve a PDF Asset Report',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportPDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/refresh',
    describeRoute({
      description:
        'An Asset Report is an immutable snapshot of a user\'s assets. In order to "refresh" an Asset Report you created previously, you can use the `/asset_report/refresh` endpoint to create a new Asset Report based on the old one, but with the most recent data available.\n\nThe new Asset Report will contain the same Items as the original Report, as well as the same filters applied by any call to `/asset_report/filter`. By default, the new Asset Report will also use the same parameters you submitted with your original `/asset_report/create` request, but the original `days_requested` value and the values of any parameters in the `options` object can be overridden with new values. To change these arguments, simply supply new values for them in your request to `/asset_report/refresh`. Submit an empty string ("") for any previously-populated fields you would like set as empty.',
      externalDocs: { url: '/api/products/assets/#asset_reportrefresh' },
      operationId: 'assetReportRefresh',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    asset_report_id: 'c33ebe8b-6a63-4d74-a83d-d39791231ac0',
                    asset_report_token: 'assets-sandbox-8218d5f8-6d6d-403d-92f5-13a9afaa4398',
                    request_id: 'NBZaq',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AssetReportRefreshResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Refresh an Asset Report',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/remove',
    describeRoute({
      description:
        'The `/item/remove` endpoint allows you to invalidate an `access_token`, meaning you will not be able to create new Asset Reports with it. Removing an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove them specifically.\n\nThe `/asset_report/remove` endpoint allows you to remove an Asset Report. Removing an Asset Report invalidates its `asset_report_token`, meaning you will no longer be able to use it to access Report data or create new Audit Copies. Removing an Asset Report does not affect the underlying Items, but does invalidate any `audit_copy_tokens` associated with the Asset Report.',
      externalDocs: { url: '/api/products/assets/#asset_reportremove' },
      operationId: 'assetReportRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { removed: true, request_id: 'I6zHN' } } },
              schema: resolver(toStandardSchemaV1(AssetReportRemoveResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an Asset Report',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
