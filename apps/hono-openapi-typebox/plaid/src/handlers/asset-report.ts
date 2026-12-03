import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  AssetReportCreateRequestSchema,
  AssetReportCreateResponseSchema,
  AssetReportRefreshRequestSchema,
  AssetReportRefreshResponseSchema,
  AssetReportRemoveRequestSchema,
  AssetReportRemoveResponseSchema,
  AssetReportFilterRequestSchema,
  AssetReportFilterResponseSchema,
  AssetReportGetRequestSchema,
  AssetReportGetResponseSchema,
  AssetReportPDFGetRequestSchema,
  AssetReportPDFGetResponseSchema,
  AssetReportAuditCopyCreateRequestSchema,
  AssetReportAuditCopyCreateResponseSchema,
  AssetReportAuditCopyGetRequestSchema,
  AssetReportAuditCopyRemoveRequestSchema,
  AssetReportAuditCopyRemoveResponseSchema,
  AssetReportAuditCopyPdfGetRequestSchema,
  AssetReportAuditCopyPdfGetResponseSchema,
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
    '/asset_report/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create an Asset Report',
      externalDocs: { url: '/api/products/assets/#asset_reportcreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    asset_report_token: 'assets-sandbox-6f12f5bb-22dd-4855-b918-f47ec439198a',
                    asset_report_id: '1f414183-220c-44f5-b0c8-bc0e6d4053bb',
                    request_id: 'Iam3b',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportCreate',
      description:
        'The `/asset_report/create` endpoint initiates the process of creating an Asset Report, which can then be retrieved by passing the `asset_report_token` return value to the `/asset_report/get` or `/asset_report/pdf/get` endpoints.\n\nThe Asset Report takes some time to be created and is not available immediately after calling `/asset_report/create`. The exact amount of time to create the report will vary depending on how many days of history are requested and will typically range from a few seconds to about one minute. When the Asset Report is ready to be retrieved using `/asset_report/get` or `/asset_report/pdf/get`, Plaid will fire a `PRODUCT_READY` webhook. For full details of the webhook schema, see [Asset Report webhooks](https://plaid.com/docs/api/products/assets/#webhooks).\n\nThe `/asset_report/create` endpoint creates an Asset Report at a moment in time. Asset Reports are immutable. To get an updated Asset Report, use the `/asset_report/refresh` endpoint.',
    }),
    validator('json', toStandardSchemaV1(AssetReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve an Asset Report',
      externalDocs: { url: '/api/products/assets/#asset_reportget' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    report: {
                      asset_report_id: '028e8404-a013-4a45-ac9e-002482f9cafc',
                      client_report_id: 'client_report_id_1221',
                      date_generated: '2023-03-30T18:27:37Z',
                      days_requested: 90,
                      items: [
                        {
                          accounts: [
                            {
                              account_id: '1qKRXQjk8xUWDJojNwPXTj8gEmR48piqRNye8',
                              balances: {
                                available: 43200,
                                current: 43200,
                                limit: null,
                                margin_loan_amount: null,
                                iso_currency_code: 'USD',
                                unofficial_currency_code: null,
                              },
                              days_available: 90,
                              historical_balances: [
                                {
                                  current: 49050,
                                  date: '2023-03-29',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 49050,
                                  date: '2023-03-28',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 49050,
                                  date: '2023-03-27',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 49050,
                                  date: '2023-03-26',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: 49050,
                                  date: '2023-03-25',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              mask: '4444',
                              name: 'Plaid Money Market',
                              official_name: 'Plaid Platinum Standard 1.85% Interest Money Market',
                              owners: [
                                {
                                  addresses: [
                                    {
                                      data: {
                                        city: 'Malakoff',
                                        country: 'US',
                                        region: 'NY',
                                        street: '2992 Cameron Road',
                                        postal_code: '14236',
                                      },
                                      primary: true,
                                    },
                                    {
                                      data: {
                                        city: 'San Matias',
                                        country: 'US',
                                        region: 'CA',
                                        street: '2493 Leisure Lane',
                                        postal_code: '93405-2255',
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
                                    { data: '+1 111-555-3333', primary: false, type: 'home' },
                                    { data: '+1 111-555-4444', primary: false, type: 'work' },
                                    { data: '+1 111-555-5555', primary: false, type: 'mobile' },
                                  ],
                                },
                              ],
                              ownership_type: null,
                              subtype: 'money market',
                              transactions: [
                                {
                                  account_id: '1qKRXQjk8xUWDJojNwPXTj8gEmR48piqRNye8',
                                  amount: 5850,
                                  date: '2023-03-30',
                                  iso_currency_code: 'USD',
                                  original_description: 'ACH Electronic CreditGUSTO PAY 123456',
                                  pending: false,
                                  transaction_id: 'gGQgjoeyqBF89PND6K14Sow1wddZBmtLomJ78',
                                  unofficial_currency_code: null,
                                },
                              ],
                              type: 'depository',
                            },
                            {
                              account_id: 'eG7pNLjknrFpWvP7Dkbdf3Pq6GVBPKTaQJK5v',
                              balances: {
                                available: 100,
                                current: 110,
                                limit: null,
                                margin_loan_amount: null,
                                iso_currency_code: 'USD',
                                unofficial_currency_code: null,
                              },
                              days_available: 90,
                              historical_balances: [
                                {
                                  current: 110,
                                  date: '2023-03-29',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: -390,
                                  date: '2023-03-28',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: -373.67,
                                  date: '2023-03-27',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: -284.27,
                                  date: '2023-03-26',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  current: -284.27,
                                  date: '2023-03-25',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              mask: '0000',
                              name: 'Plaid Checking',
                              official_name: 'Plaid Gold Standard 0% Interest Checking',
                              owners: [
                                {
                                  addresses: [
                                    {
                                      data: {
                                        city: 'Malakoff',
                                        country: 'US',
                                        region: 'NY',
                                        street: '2992 Cameron Road',
                                        postal_code: '14236',
                                      },
                                      primary: true,
                                    },
                                    {
                                      data: {
                                        city: 'San Matias',
                                        country: 'US',
                                        region: 'CA',
                                        street: '2493 Leisure Lane',
                                        postal_code: '93405-2255',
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
                                    { data: '+1 111-555-3333', primary: false, type: 'home' },
                                    { data: '+1 111-555-4444', primary: false, type: 'work' },
                                    { data: '+1 111-555-5555', primary: false, type: 'mobile' },
                                  ],
                                },
                              ],
                              ownership_type: null,
                              subtype: 'checking',
                              transactions: [
                                {
                                  account_id: 'eG7pNLjknrFpWvP7Dkbdf3Pq6GVBPKTaQJK5v',
                                  amount: 89.4,
                                  date: '2023-03-27',
                                  iso_currency_code: 'USD',
                                  original_description: 'SparkFun',
                                  pending: false,
                                  transaction_id: '4zBRq1Qem4uAPnoyKjJNTRQpQddM4ztlo1PLD',
                                  unofficial_currency_code: null,
                                },
                                {
                                  account_id: 'eG7pNLjknrFpWvP7Dkbdf3Pq6GVBPKTaQJK5v',
                                  amount: 12,
                                  date: '2023-03-28',
                                  iso_currency_code: 'USD',
                                  original_description: 'McDonalds #3322',
                                  pending: false,
                                  transaction_id: 'dkjL41PnbKsPral79jpxhMWdW55gkPfBkWpRL',
                                  unofficial_currency_code: null,
                                },
                                {
                                  account_id: 'eG7pNLjknrFpWvP7Dkbdf3Pq6GVBPKTaQJK5v',
                                  amount: 4.33,
                                  date: '2023-03-28',
                                  iso_currency_code: 'USD',
                                  original_description: 'Starbucks',
                                  pending: false,
                                  transaction_id: 'a84ZxQaWDAtDL3dRgmazT57K7jjN3WFkNWMDy',
                                  unofficial_currency_code: null,
                                },
                                {
                                  account_id: 'eG7pNLjknrFpWvP7Dkbdf3Pq6GVBPKTaQJK5v',
                                  amount: -500,
                                  date: '2023-03-29',
                                  iso_currency_code: 'USD',
                                  original_description: 'United Airlines **** REFUND ****',
                                  pending: false,
                                  transaction_id: 'xG9jbv3eMoFWepzB7wQLT3LoLggX5Duy1Gbe5',
                                  unofficial_currency_code: null,
                                },
                              ],
                              type: 'depository',
                            },
                          ],
                          date_last_updated: '2023-03-30T18:25:26Z',
                          institution_id: 'ins_109508',
                          institution_name: 'First Platypus Bank',
                          item_id: 'AZMP7JrGXgtPd3AQMeg7hwMKgk5E8qU1V5ME7',
                        },
                      ],
                      user: {
                        client_user_id: 'uid_40332',
                        email: 'abcharleston@example.com',
                        first_name: 'Anna',
                        last_name: 'Charleston',
                        middle_name: 'B',
                        phone_number: '1-415-867-5309',
                        ssn: '111-22-1234',
                      },
                    },
                    request_id: 'GVzMdiDd8DDAQK4',
                    warnings: [],
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportGet',
      description:
        'The `/asset_report/get` endpoint retrieves the Asset Report in JSON format. Before calling `/asset_report/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nBy default, an Asset Report includes transaction descriptions as returned by the bank, as opposed to parsed and categorized by Plaid. You can also receive cleaned and categorized transactions, as well as additional insights like merchant name or location information. We call this an Asset Report with Insights. An Asset Report with Insights provides transaction category, location, and merchant information in addition to the transaction strings provided in a standard Asset Report. To retrieve an Asset Report with Insights, call the `/asset_report/get` endpoint with `include_insights` set to `true`.\n\nFor latency-sensitive applications, you can optionally call `/asset_report/create` with `options.add_ons` set to `["fast_assets"]`. This will cause Plaid to create two versions of the Asset Report: one with only current and available balance and identity information, and then later on the complete Asset Report. You will receive separate webhooks for each version of the Asset Report.',
    }),
    validator('json', toStandardSchemaV1(AssetReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/pdf/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve a PDF Asset Report',
      externalDocs: { url: '/api/products/assets/#asset_reportpdfget' },
      responses: {
        '200': {
          description: 'A PDF of the Asset Report',
          content: {
            'application/pdf': {
              schema: resolver(toStandardSchemaV1(AssetReportPDFGetResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportPdfGet',
      description:
        'The `/asset_report/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/asset_report/pdf/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nThe response to `/asset_report/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
    }),
    validator('json', toStandardSchemaV1(AssetReportPDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh an Asset Report',
      externalDocs: { url: '/api/products/assets/#asset_reportrefresh' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportRefreshResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    asset_report_id: 'c33ebe8b-6a63-4d74-a83d-d39791231ac0',
                    asset_report_token: 'assets-sandbox-8218d5f8-6d6d-403d-92f5-13a9afaa4398',
                    request_id: 'NBZaq',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportRefresh',
      description:
        'An Asset Report is an immutable snapshot of a user\'s assets. In order to "refresh" an Asset Report you created previously, you can use the `/asset_report/refresh` endpoint to create a new Asset Report based on the old one, but with the most recent data available.\n\nThe new Asset Report will contain the same Items as the original Report, as well as the same filters applied by any call to `/asset_report/filter`. By default, the new Asset Report will also use the same parameters you submitted with your original `/asset_report/create` request, but the original `days_requested` value and the values of any parameters in the `options` object can be overridden with new values. To change these arguments, simply supply new values for them in your request to `/asset_report/refresh`. Submit an empty string ("") for any previously-populated fields you would like set as empty.\n\nNote: Asset Report refresh is not supported in Canada.',
    }),
    validator('json', toStandardSchemaV1(AssetReportRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/filter',
    describeRoute({
      tags: ['plaid'],
      summary: 'Filter Asset Report',
      externalDocs: { url: '/api/products/assets/#asset_reportfilter' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportFilterResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    asset_report_token: 'assets-sandbox-bc410c6a-4653-4c75-985c-e757c3497c5c',
                    asset_report_id: 'fdc09207-0cef-4d88-b5eb-0d970758ebd9',
                    request_id: 'qEg07',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportFilter',
      description:
        "By default, an Asset Report will contain all of the accounts on a given Item. In some cases, you may not want the Asset Report to contain all accounts. For example, you might have the end user choose which accounts are relevant in Link using the Account Select view, which you can enable in the dashboard. Or, you might always exclude certain account types or subtypes, which you can identify by using the `/accounts/get` endpoint. To narrow an Asset Report to only a subset of accounts, use the `/asset_report/filter` endpoint.\n\nTo exclude certain Accounts from an Asset Report, first use the `/asset_report/create` endpoint to create the report, then send the `asset_report_token` along with a list of `account_ids` to exclude to the `/asset_report/filter` endpoint, to create a new Asset Report which contains only a subset of the original Asset Report's data.\n\nBecause Asset Reports are immutable, calling `/asset_report/filter` does not alter the original Asset Report in any way; rather, `/asset_report/filter` creates a new Asset Report with a new token and id. Asset Reports created via `/asset_report/filter` do not contain new Asset data, and are not billed.\n\nPlaid will fire a [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook once generation of the filtered Asset Report has completed.",
    }),
    validator('json', toStandardSchemaV1(AssetReportFilterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Delete an Asset Report',
      externalDocs: { url: '/api/products/assets/#asset_reportremove' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportRemoveResponseSchema)),
              examples: { 'example-1': { value: { removed: true, request_id: 'I6zHN' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportRemove',
      description:
        'The `/item/remove` endpoint allows you to invalidate an `access_token`, meaning you will not be able to create new Asset Reports with it. Removing an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove them specifically.\n\nThe `/asset_report/remove` endpoint allows you to remove access to an Asset Report. Removing an Asset Report invalidates its `asset_report_token`, meaning you will no longer be able to use it to access Report data or create new Audit Copies. Removing an Asset Report does not affect the underlying Items, but does invalidate any `audit_copy_tokens` associated with the Asset Report.',
    }),
    validator('json', toStandardSchemaV1(AssetReportRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create Asset Report Audit Copy',
      externalDocs: { url: '/api/products/assets/#asset_reportaudit_copycreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportAuditCopyCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    audit_copy_token: 'a-sandbox-3tau2cwvybdvrhucaaai27ulu4',
                    request_id: 'Iam3b',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportAuditCopyCreate',
      description:
        "Plaid can provide an Audit Copy of any Asset Report directly to a participating third party on your behalf. For example, Plaid can supply an Audit Copy directly to the GSEs on your behalf if you participate in Fannie Mae's Day 1 Certainty™ program or utilize Freddie Mac's Loan Product Advisor® (LPA®) Asset and Income Modeler (AIM). An Audit Copy contains the same underlying data as the Asset Report.\n\nTo grant access to an Audit Copy, use the `/asset_report/audit_copy/create` endpoint to create an `audit_copy_token` and then pass that token to the third party who needs access. Each third party has its own `auditor_id`, for example `fannie_mae`. You'll need to create a separate Audit Copy for each third party to whom you want to grant access to the Report.",
    }),
    validator('json', toStandardSchemaV1(AssetReportAuditCopyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/get',
    describeRoute({
      summary: 'Retrieve an Asset Report Audit Copy',
      tags: ['plaid'],
      operationId: 'assetReportAuditCopyGet',
      externalDocs: { url: '/none/' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportGetResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        '`/asset_report/audit_copy/get` allows auditors to get a copy of an Asset Report that was previously shared via the `/asset_report/audit_copy/create` endpoint.  The caller of `/asset_report/audit_copy/create` must provide the `audit_copy_token` to the auditor.  This token can then be used to call `/asset_report/audit_copy/get`.',
    }),
    validator('json', toStandardSchemaV1(AssetReportAuditCopyGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/pdf/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve a PDF Asset Report Audit Copy',
      externalDocs: { url: '/none/' },
      responses: {
        '200': {
          description: 'A PDF of the Asset Report Audit Copy',
          content: {
            'application/pdf': {
              schema: resolver(toStandardSchemaV1(AssetReportAuditCopyPdfGetResponseSchema)),
              examples: {
                'example-1': {
                  value:
                    'JVBERi0xLjQKJeLjz9MKMyAwIG9iaiA8PC9MZW5ndGggNDY2MS9GaWx0ZXIvRmxhdGVEZWNvZGU+PnN0cmVhbQp4nF2SyY4cMRBF94VdzI0O...',
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportAuditCopyPdfGet',
      description:
        'The `/asset_report/audit_copy/pdf/get` endpoint retrieves an Asset Report Audit Copy in PDF format. The caller must provide the `audit_copy_token` that was shared via the `/asset_report/audit_copy/create` endpoint.\n\nThe response to `/asset_report/audit_copy/pdf/get` is the PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
    }),
    validator('json', toStandardSchemaV1(AssetReportAuditCopyPdfGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove Asset Report Audit Copy',
      externalDocs: { url: '/api/products/assets/#asset_reportaudit_copyremove' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportAuditCopyRemoveResponseSchema)),
              examples: {
                'example-1': { value: { removed: true, request_id: 'm8MDnv9okwxFNBV' } },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'assetReportAuditCopyRemove',
      description:
        'The `/asset_report/audit_copy/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Asset Report, the Asset Report itself and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
    }),
    validator('json', toStandardSchemaV1(AssetReportAuditCopyRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
