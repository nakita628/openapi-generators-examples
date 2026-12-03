import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreditSessionsGetRequestSchema,
  CreditSessionsGetResponseSchema,
  PlaidErrorSchema,
  CreditBankIncomeGetRequestSchema,
  CreditBankIncomeGetResponseSchema,
  CreditBankIncomePDFGetRequestSchema,
  CreditBankIncomePDFGetResponseSchema,
  CreditBankIncomeRefreshRequestSchema,
  CreditBankIncomeRefreshResponseSchema,
  CreditBankIncomeWebhookUpdateRequestSchema,
  CreditBankIncomeWebhookUpdateResponseSchema,
  CreditBankStatementsUploadsGetRequestSchema,
  CreditPayrollIncomeParsingConfigUpdateRequestSchema,
  CreditPayrollIncomeParsingConfigUpdateResponseSchema,
  CreditBankStatementsUploadsGetResponseSchema,
  CreditPayrollIncomeRiskSignalsGetRequestSchema,
  CreditPayrollIncomeRiskSignalsGetResponseSchema,
  CreditAuditCopyTokenCreateRequestSchema,
  CreditAuditCopyTokenCreateResponseSchema,
  CreditAuditCopyTokenRemoveRequestSchema,
  CreditAuditCopyTokenRemoveResponseSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomeGetResponseSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomePrecheckResponseSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditPayrollIncomeRefreshResponseSchema,
  CreditEmploymentGetRequestSchema,
  CreditEmploymentGetResponseSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayCreateResponseSchema,
  CreditRelayGetRequestSchema,
  CreditRelayPDFGetRequestSchema,
  CreditRelayPDFGetResponseSchema,
  CreditRelayRefreshRequestSchema,
  CreditRelayRefreshResponseSchema,
  CreditRelayRemoveRequestSchema,
  CreditRelayRemoveResponseSchema,
  AssetReportGetResponseSchema,
  CreditAuditCopyTokenUpdateRequestSchema,
  CreditAuditCopyTokenUpdateResponseSchema,
  AssetReportFreddieGetRequestSchema,
  AssetReportFreddieGetResponseSchema,
  CreditFreddieMacReportsGetRequestSchema,
  CreditFreddieMacReportsGetResponseSchema,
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

export const creditHandler = new Hono()
  .post(
    '/credit/audit_copy_token/update',
    describeRoute({
      tags: ['plaid'],
      summary: 'Update an Audit Copy Token',
      externalDocs: { url: '/none/' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditAuditCopyTokenUpdateResponseSchema)),
              examples: {
                'example-1': { value: { request_id: 'eYupqX1mZkEuQRx', updated: true } },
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
      operationId: 'creditAuditCopyTokenUpdate',
      description:
        'The `/credit/audit_copy_token/update` endpoint updates an existing Audit Copy Token by adding the report tokens in the `report_tokens` field to the `audit_copy_token`. If the Audit Copy Token already contains a report of a certain type, it will be replaced with the token provided in the `report_tokens` field.',
    }),
    validator('json', toStandardSchemaV1(CreditAuditCopyTokenUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/sessions/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve Link sessions for your user',
      externalDocs: { url: '/api/products/income/#creditsessionsget' },
      operationId: 'creditSessionsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditSessionsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'Aim3b',
                    sessions: [
                      {
                        link_session_id: '356dbb28-7f98-44d1-8e6d-0cec580f3171',
                        results: {
                          item_add_results: [
                            {
                              public_token: 'public-sandbox-5c224a01-8314-4491-a06f-39e193d5cddc',
                              item_id: 'M5eVJqLnv3tbzdngLDp9FL5OlDNxlNhlE55op',
                              institution_id: 'ins_56',
                            },
                          ],
                          bank_income_results: [
                            {
                              status: 'APPROVED',
                              item_id: 'M5eVJqLnv3tbzdngLDp9FL5OlDNxlNhlE55op',
                              institution_id: 'ins_56',
                            },
                          ],
                        },
                        session_start_time: '2022-09-30T23:40:30.946225Z',
                      },
                      {
                        link_session_id: 'f742cae8-31e4-49cc-a621-6cafbdb26fb9',
                        results: {
                          payroll_income_results: [
                            {
                              num_paystubs_retrieved: 2,
                              num_w2s_retrieved: 1,
                              institution_id: 'ins_92',
                            },
                          ],
                        },
                        session_start_time: '2022-09-26T23:40:30.946225Z',
                      },
                    ],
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
      description:
        'This endpoint can be used for your end users after they complete the Link flow. This endpoint returns a list of Link sessions that your user completed, where each session includes the results from the Link flow.\n\nThese results include details about the Item that was created and some product related metadata (showing, for example, whether the user finished the bank income verification step).',
    }),
    validator('json', toStandardSchemaV1(CreditSessionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create Asset or Income Report Audit Copy Token',
      externalDocs: { url: '/api/products/income/#creditaudit_copy_tokencreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditAuditCopyTokenCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    audit_copy_token: 'a-production-3tau2cwvybdvrhucaaai27ulu4',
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
      operationId: 'creditAuditCopyTokenCreate',
      description:
        "Plaid can create an Audit Copy token of an Asset Report and/or Income Report to share with a participating Government-Sponsored Enterprise (GSE) if you participate in Fannie Mae's Day 1 Certainty™ program or utilize Freddie Mac's Loan Product Advisor® (LPA®) Asset and Income Modeler (AIM). An Audit Copy token contains the same underlying data as the Asset Report and/or Income Report (result of `/credit/payroll_income/get`).\n\nUse the `/credit/audit_copy_token/create` endpoint to create an `audit_copy_token` and then pass that token to the GSE who needs access.",
    }),
    validator('json', toStandardSchemaV1(CreditAuditCopyTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove an Audit Copy token',
      externalDocs: { url: '/api/products/income/#creditaudit_copy_tokenremove' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditAuditCopyTokenRemoveResponseSchema)),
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
      operationId: 'creditReportAuditCopyRemove',
      description:
        'The `/credit/audit_copy_token/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Report data and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
    }),
    validator('json', toStandardSchemaV1(CreditAuditCopyTokenRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/asset_report/freddie_mac/get',
    describeRoute({
      tags: ['plaid'],
      summary:
        'Retrieve an Asset Report with Freddie Mac format. Only Freddie Mac can use this endpoint.',
      externalDocs: { url: '/none/' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetReportFreddieGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    SchemaVersion: 1,
                    DEAL: {
                      LOANS: {
                        LOAN: {
                          LOAN_IDENTIFIERS: {
                            LOAN_IDENTIFIER: {
                              LoanIdentifier: '100016746',
                              LoanIdentifierType: 'LenderLoan',
                            },
                          },
                        },
                      },
                      PARTIES: {
                        PARTY: [
                          {
                            INDIVIDUAL: { NAME: { FirstName: 'John', LastName: 'Deere' } },
                            ROLES: { ROLE: { ROLE_DETAIL: { PartyRoleType: 'Borrower' } } },
                            TAXPAYER_IDENTIFIERS: {
                              TAXPAYER_IDENTIFIER: {
                                TaxpayerIdentifierType: 'SocialSecurityNumber',
                                TaxpayerIdentifierValue: '123-45-6789',
                              },
                            },
                          },
                        ],
                      },
                      SERVICES: {
                        SERVICE: {
                          VERIFICATION_OF_ASSET: {
                            REPORTING_INFORMATION: {
                              ReportingInformationIdentifier: 'a-prod-kol4xb5y4nf2zecqalb2d55mze',
                            },
                            SERVICE_PRODUCT_FULFILLMENT: {
                              SERVICE_PRODUCT_FULFILLMENT_DETAIL: {
                                VendorOrderIdentifier: 'PLAID',
                                ServiceProductFulfillmentIdentifier: 'VOA',
                              },
                            },
                            VERIFICATION_OF_ASSET_RESPONSE: {
                              ASSETS: {
                                ASSET: [
                                  {
                                    ASSET_DETAIL: {
                                      AssetAccountIdentifier: '3847',
                                      AssetUniqueIdentifier: 'c251a55e-c503-471b-a3b1-11a9243bc189',
                                      AssetAsOfDate: '2022-07-27',
                                      AssetDescription: 'Unlimited Cash Rewards Visa Signature',
                                      AssetAvailableBalanceAmount: 2073.99,
                                      AssetCurrentBalanceAmount: 2007.09,
                                      AssetType: 'Other',
                                      AssetTypeAdditionalDescription: 'credit card',
                                      AssetDaysRequestedCount: 61,
                                      AssetOwnershipType: null,
                                    },
                                    ASSET_OWNERS: {
                                      ASSET_OWNER: [
                                        { AssetOwnerText: 'Alberta Bobbeth Charleson' },
                                      ],
                                    },
                                    ASSET_HOLDER: { NAME: { FullName: 'Wells Fargo' } },
                                    ASSET_TRANSACTIONS: {
                                      ASSET_TRANSACTION: [
                                        {
                                          ASSET_TRANSACTION_DETAIL: {
                                            AssetTransactionUniqueIdentifier:
                                              '7jagxo9Eq6cXPKM8eMNJUgeeNnbgQdSDw6zgN',
                                            AssetTransactionAmount: 34.43,
                                            AssetTransactionDate: '2022-07-19',
                                            AssetTransactionPostDate: '2022-07-19',
                                            AssetTransactionType: 'Debit',
                                            AssetInvestmentTransactionTypeDescription: null,
                                            AssetTransactionPaidByName: null,
                                            AssetTransactionTypeAdditionalDescription: null,
                                            AssetTransactionCategoryType: 'FoodDining',
                                            FinancialInstitutionTransactionIdentifier: null,
                                          },
                                          ASSET_TRANSACTION_DESCRIPTON: [
                                            {
                                              AssetTransactionDescription:
                                                'TONYS PIZZA NAPOLETANA SAN FRANCISCOCA',
                                            },
                                          ],
                                        },
                                      ],
                                    },
                                    VALIDATION_SOURCES: {
                                      VALIDATION_SOURCE: [
                                        {
                                          ValidationSourceName: '',
                                          ValidationSourceReferenceIdentifier: '',
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          },
                          STATUSES: { STATUS: { StatusCode: 'success', StatusDescription: null } },
                        },
                      },
                    },
                    request_id: 'eYupqX1mZkEuQRx',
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
      operationId: 'creditAssetReportFreddieMacGet',
      description:
        "The `/credit/asset_report/freddie_mac/get` endpoint retrieves the Asset Report in Freddie Mac's JSON format.",
    }),
    validator('json', toStandardSchemaV1(AssetReportFreddieGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/freddie_mac/reports/get',
    describeRoute({
      tags: ['plaid'],
      summary:
        'Retrieve an Asset Report with Freddie Mac format (aka VOA - Verification Of Assets), and a Verification Of Employment (VOE) report if this one is available. Only Freddie Mac can use this endpoint.',
      externalDocs: { url: '/none/' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditFreddieMacReportsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    SchemaVersion: 2.4,
                    DEAL: {
                      LOANS: {
                        LOAN: {
                          LoanRoleType: 'SubjectLoan',
                          LOAN_IDENTIFIERS: {
                            LOAN_IDENTIFIER: [
                              { LoanIdentifier: '100016746', LoanIdentifierType: 'LenderLoan' },
                            ],
                          },
                        },
                      },
                      PARTIES: {
                        PARTY: [
                          {
                            INDIVIDUAL: {
                              NAME: { FirstName: 'John', LastName: 'Deere', MiddleName: 'S' },
                            },
                            ROLES: { ROLE: { ROLE_DETAIL: { PartyRoleType: 'Borrower' } } },
                            TAXPAYER_IDENTIFIERS: {
                              TAXPAYER_IDENTIFIER: {
                                TaxpayerIdentifierType: 'SocialSecurityNumber',
                                TaxpayerIdentifierValue: '123-45-6789',
                              },
                            },
                          },
                        ],
                      },
                      SERVICES: {
                        SERVICE: {
                          VERIFICATION_OF_ASSET: [
                            {
                              REPORTING_INFORMATION: {
                                ReportIdentifierType: 'ReportID',
                                ReportDateTime: '',
                                ReportingInformationParentIdentifier:
                                  'a-prod-kol4xb5y4nf2zecqalb2d55mze',
                                ReportingInformationIdentifier:
                                  'assets-prod-20746587-2ad7-407f-a201-0669e1368cf7',
                              },
                              SERVICE_PRODUCT_FULFILLMENT: {
                                SERVICE_PRODUCT_FULFILLMENT_DETAIL: {
                                  VendorOrderIdentifier: 'PLAID',
                                  ServiceProductFulfillmentIdentifier: 'VOE',
                                },
                              },
                              VERIFICATION_OF_ASSET_RESPONSE: {
                                ASSETS: {
                                  ASSET: [
                                    {
                                      ASSET_DETAIL: {
                                        AssetAccountIdentifier: '3847',
                                        AssetUniqueIdentifier:
                                          'c251a55e-c503-471b-a3b1-11a9243bc189',
                                        AssetAsOfDate: '2022-07-27',
                                        AssetDescription: 'Unlimited Cash Rewards Visa Signature',
                                        AssetAvailableBalanceAmount: 0,
                                        AssetCurrentBalanceAmount: 0,
                                        AssetType: 'Other',
                                        AssetTypeAdditionalDescription: 'credit card',
                                        AssetDaysRequestedCount: 61,
                                        AssetOwnershipType: null,
                                      },
                                      ASSET_OWNERS: {
                                        ASSET_OWNER: [
                                          { AssetOwnerText: 'Alberta Bobbeth Charleson' },
                                        ],
                                      },
                                      ASSET_HOLDER: { NAME: { FullName: 'Wells Fargo' } },
                                      ASSET_TRANSACTIONS: {
                                        ASSET_TRANSACTION: [
                                          {
                                            ASSET_TRANSACTION_DETAIL: {
                                              AssetTransactionCategoryType: 'Reimbursement',
                                              AssetTransactionAmount: 0,
                                              AssetTransactionDate: '2022-07-28',
                                              AssetTransactionPostDate: '2022-07-28',
                                              AssetTransactionType: 'Credit',
                                              AssetInvestmentTransactionTypeDescription: null,
                                              AssetTransactionPaidByName: null,
                                              AssetTransactionPaidToName: null,
                                              AssetTransactionTypeAdditionalDescription: null,
                                              AssetTransactionUniqueIdentifier:
                                                '8XQ2rJzjagxp87SJLNPKM8eMNJUgeeNnbg',
                                              FinancialInstitutionTransactionIdentifier: null,
                                            },
                                            ASSET_TRANSACTION_DESCRIPTION: [
                                              {
                                                AssetTransactionDescription:
                                                  'UNITED AIRLINES SAN FRANCISCOCA',
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                      VALIDATION_SOURCES: {
                                        VALIDATION_SOURCE: [
                                          {
                                            ValidationSourceName: '',
                                            ValidationSourceReferenceIdentifier: '',
                                          },
                                        ],
                                      },
                                    },
                                  ],
                                },
                              },
                            },
                            {
                              REPORTING_INFORMATION: {
                                ReportDateTime: '',
                                ReportingInformationParentIdentifier:
                                  'a-prod-kol4xb5y4nf2zecqalb2d55mze',
                                ReportingInformationIdentifier:
                                  'assets-prod-20746587-2ad7-407f-a201-0669e1368cf7',
                                ReportIdentifierType: 'ReportID',
                              },
                              SERVICE_PRODUCT_FULFILLMENT: {
                                SERVICE_PRODUCT_FULFILLMENT_DETAIL: {
                                  VendorOrderIdentifier: 'PLAID',
                                  ServiceProductFulfillmentIdentifier: 'VOA',
                                },
                              },
                              VERIFICATION_OF_ASSET_RESPONSE: {
                                ASSETS: {
                                  ASSET: [
                                    {
                                      ASSET_DETAIL: {
                                        AssetAccountIdentifier: '3847',
                                        AssetUniqueIdentifier:
                                          'c251a55e-c503-471b-a3b1-11a9243bc189',
                                        AssetAsOfDate: '2022-07-27',
                                        AssetDescription: 'Unlimited Cash Rewards Visa Signature',
                                        AssetAvailableBalanceAmount: 2073.99,
                                        AssetCurrentBalanceAmount: 2007.09,
                                        AssetType: 'Other',
                                        AssetTypeAdditionalDescription: 'credit card',
                                        AssetDaysRequestedCount: 61,
                                        AssetOwnershipType: null,
                                      },
                                      ASSET_OWNERS: {
                                        ASSET_OWNER: [
                                          { AssetOwnerText: 'Alberta Bobbeth Charleson' },
                                        ],
                                      },
                                      ASSET_HOLDER: { NAME: { FullName: 'Wells Fargo' } },
                                      ASSET_TRANSACTIONS: {
                                        ASSET_TRANSACTION: [
                                          {
                                            ASSET_TRANSACTION_DETAIL: {
                                              AssetTransactionUniqueIdentifier:
                                                '7jagxo9Eq6cXPKM8eMNJUgeeNnbgQdSDw6zgN',
                                              AssetTransactionAmount: 34.43,
                                              AssetTransactionDate: '2022-07-19',
                                              AssetTransactionPostDate: '2022-07-19',
                                              AssetTransactionType: 'Debit',
                                              AssetInvestmentTransactionTypeDescription: null,
                                              AssetTransactionPaidByName: null,
                                              AssetTransactionTypeAdditionalDescription: null,
                                              AssetTransactionCategoryType: 'FoodDining',
                                              FinancialInstitutionTransactionIdentifier: null,
                                            },
                                            ASSET_TRANSACTION_DESCRIPTION: [
                                              {
                                                AssetTransactionDescription:
                                                  'TONYS PIZZA NAPOLETANA SAN FRANCISCOCA',
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                      VALIDATION_SOURCES: {
                                        VALIDATION_SOURCE: [
                                          {
                                            ValidationSourceName: '',
                                            ValidationSourceReferenceIdentifier: '',
                                          },
                                        ],
                                      },
                                    },
                                  ],
                                },
                              },
                            },
                          ],
                          STATUSES: { STATUS: { StatusCode: 'success', StatusDescription: null } },
                        },
                      },
                    },
                    request_id: 'eYupqX1mZkEuQRx',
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
      operationId: 'creditFreddieMacReportsGet',
      description:
        'The `/credit/freddie_mac/reports/get` endpoint retrieves the Verification of Assets and Verification of Employment reports.',
    }),
    validator('json', toStandardSchemaV1(CreditFreddieMacReportsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/get',
    describeRoute({
      summary: 'Retrieve information from the bank accounts used for income verification',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditBankIncomeGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    bank_income: [
                      {
                        bank_income_id: 'dacc92a0-cb59-43a5-ba24-1b1c07a03f28',
                        bank_income_summary: {
                          end_date: '2024-08-21',
                          historical_summary: [
                            {
                              end_date: '2024-08-21',
                              iso_currency_code: 'USD',
                              start_date: '2024-08-06',
                              total_amount: 4090.14,
                              total_amounts: [
                                {
                                  amount: 4090.14,
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              transactions: [
                                {
                                  amount: 120.12,
                                  check_number: null,
                                  date: '2024-08-07',
                                  iso_currency_code: 'USD',
                                  name: 'TEXAS OAG CHILD SUPPORT',
                                  original_description: 'TEXAS OAG CHILD SUPPORT',
                                  transaction_id: 'EZMmvwREqlSGmlRam7bzFKyBll3kJjU4xKm1w',
                                  unofficial_currency_code: null,
                                },
                                {
                                  amount: 1525,
                                  check_number: null,
                                  date: '2024-08-08',
                                  iso_currency_code: 'USD',
                                  name: 'AIRBNB PAYMENTS PPD ID: 1234567890',
                                  original_description: 'AIRBNB PAYMENTS PPD ID: 1234567890',
                                  transaction_id: 'Wr6jzLwg1qs6ag9Xa8BrCpBAPPxnEXF6ZmjDR',
                                  unofficial_currency_code: null,
                                },
                                {
                                  amount: 500,
                                  check_number: null,
                                  date: '2024-08-12',
                                  iso_currency_code: 'USD',
                                  name: 'TWC-BENEFITS/UI BENEFIT',
                                  original_description: 'TWC-BENEFITS/UI BENEFIT',
                                  transaction_id: 'Aj7Apx5bDyIA3VRl35yqC18wXXorBgI9rX5dp',
                                  unofficial_currency_code: null,
                                },
                                {
                                  amount: 1000.7,
                                  check_number: null,
                                  date: '2024-08-15',
                                  iso_currency_code: 'USD',
                                  name: 'PLAID PAYROLL',
                                  original_description: 'PLAID PAYROLL',
                                  transaction_id: 'G1L9oybBrKSMPmBdPzXoFN8aGGE7gXC6MeoQB',
                                  unofficial_currency_code: null,
                                },
                                {
                                  amount: 824.2,
                                  check_number: null,
                                  date: '2024-08-15',
                                  iso_currency_code: 'USD',
                                  name: 'SSI TREAS 310 XXSUPP SEC PPD ID: 1234567890',
                                  original_description:
                                    'SSI TREAS 310 XXSUPP SEC PPD ID: 1234567890',
                                  transaction_id: 'nWLlwMm1qxi8DomvDXP3FaGjXX5bm9TAlyQnk',
                                  unofficial_currency_code: null,
                                },
                                {
                                  amount: 120.12,
                                  check_number: null,
                                  date: '2024-08-21',
                                  iso_currency_code: 'USD',
                                  name: 'TEXAS OAG CHILD SUPPORT',
                                  original_description: 'TEXAS OAG CHILD SUPPORT',
                                  transaction_id: 'b7dkg6eQbPFQeRvVeZlxcqxZooa7nWSmb47dj',
                                  unofficial_currency_code: null,
                                },
                              ],
                              unofficial_currency_code: null,
                            },
                          ],
                          income_categories_count: 5,
                          income_sources_count: 5,
                          income_transactions_count: 6,
                          iso_currency_code: 'USD',
                          start_date: '2024-08-07',
                          total_amount: 4090.14,
                          total_amounts: [
                            {
                              amount: 4090.14,
                              iso_currency_code: 'USD',
                              unofficial_currency_code: null,
                            },
                          ],
                          unofficial_currency_code: null,
                        },
                        days_requested: 15,
                        generated_time: '2024-08-21T18:10:46.293199Z',
                        items: [
                          {
                            bank_income_accounts: [
                              {
                                account_id: 'G1L9oybBrKSMPmBdPzXoFN8oo16rqqC6PwkA5',
                                mask: '9217',
                                name: 'Checking',
                                official_name: 'Plaid checking',
                                owners: [
                                  {
                                    addresses: [],
                                    emails: [],
                                    names: ['Jane Doe'],
                                    phone_numbers: [],
                                  },
                                ],
                                subtype: 'checking',
                                type: 'depository',
                              },
                            ],
                            bank_income_sources: [
                              {
                                account_id: 'G1L9oybBrKSMPmBdPzXoFN8oo16rqqC6PwkA5',
                                end_date: '2024-08-15',
                                historical_summary: [
                                  {
                                    end_date: '2024-08-21',
                                    iso_currency_code: 'USD',
                                    start_date: '2024-08-06',
                                    total_amount: 1000.7,
                                    total_amounts: [
                                      {
                                        amount: 1000.7,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: 1000.7,
                                        check_number: null,
                                        date: '2024-08-15',
                                        iso_currency_code: 'USD',
                                        name: 'PLAID PAYROLL',
                                        original_description: 'PLAID PAYROLL',
                                        transaction_id: 'G1L9oybBrKSMPmBdPzXoFN8aGGE7gXC6MeoQB',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                ],
                                income_category: 'SALARY',
                                income_description: 'PLAID PAYROLL',
                                income_source_id: '0e9d6fbc-29de-4225-9843-2f71e02a54d1',
                                pay_frequency: 'UNKNOWN',
                                start_date: '2024-08-15',
                                total_amount: 1000.7,
                                transaction_count: 1,
                              },
                              {
                                account_id: 'G1L9oybBrKSMPmBdPzXoFN8oo16rqqC6PwkA5',
                                end_date: '2024-08-15',
                                historical_summary: [
                                  {
                                    end_date: '2024-08-21',
                                    iso_currency_code: 'USD',
                                    start_date: '2024-08-06',
                                    total_amount: 824.2,
                                    total_amounts: [
                                      {
                                        amount: 824.2,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: 824.2,
                                        check_number: null,
                                        date: '2024-08-15',
                                        iso_currency_code: 'USD',
                                        name: 'SSI TREAS 310 XXSUPP SEC PPD ID: 1234567890',
                                        original_description:
                                          'SSI TREAS 310 XXSUPP SEC PPD ID: 1234567890',
                                        transaction_id: 'nWLlwMm1qxi8DomvDXP3FaGjXX5bm9TAlyQnk',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                ],
                                income_category: 'LONG_TERM_DISABILITY',
                                income_description: 'SSI TREAS 310 XXSUPP SEC PPD ID: 1234567890',
                                income_source_id: '88bc00d8-2bb1-42d0-a054-db3f20948283',
                                pay_frequency: 'UNKNOWN',
                                start_date: '2024-08-15',
                                total_amount: 824.2,
                                transaction_count: 1,
                              },
                              {
                                account_id: 'G1L9oybBrKSMPmBdPzXoFN8oo16rqqC6PwkA5',
                                end_date: '2024-08-08',
                                historical_summary: [
                                  {
                                    end_date: '2024-08-21',
                                    iso_currency_code: 'USD',
                                    start_date: '2024-08-06',
                                    total_amount: 1525,
                                    total_amounts: [
                                      {
                                        amount: 1525,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: 1525,
                                        check_number: null,
                                        date: '2024-08-08',
                                        iso_currency_code: 'USD',
                                        name: 'AIRBNB PAYMENTS PPD ID: 1234567890',
                                        original_description: 'AIRBNB PAYMENTS PPD ID: 1234567890',
                                        transaction_id: 'Wr6jzLwg1qs6ag9Xa8BrCpBAPPxnEXF6ZmjDR',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                ],
                                income_category: 'RENTAL',
                                income_description: 'AIRBNB PAYMENTS PPD ID: 1234567890',
                                income_source_id: '063689af-7299-4327-b71f-9d8849a40c0e',
                                pay_frequency: 'UNKNOWN',
                                start_date: '2024-08-08',
                                total_amount: 1525,
                                transaction_count: 1,
                              },
                              {
                                account_id: 'G1L9oybBrKSMPmBdPzXoFN8oo16rqqC6PwkA5',
                                end_date: '2024-08-12',
                                historical_summary: [
                                  {
                                    end_date: '2024-08-21',
                                    iso_currency_code: 'USD',
                                    start_date: '2024-08-06',
                                    total_amount: 500,
                                    total_amounts: [
                                      {
                                        amount: 500,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: 500,
                                        check_number: null,
                                        date: '2024-08-12',
                                        iso_currency_code: 'USD',
                                        name: 'TWC-BENEFITS/UI BENEFIT',
                                        original_description: 'TWC-BENEFITS/UI BENEFIT',
                                        transaction_id: 'Aj7Apx5bDyIA3VRl35yqC18wXXorBgI9rX5dp',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                ],
                                income_category: 'UNEMPLOYMENT',
                                income_description: 'TWC-BENEFITS/UI BENEFIT',
                                income_source_id: 'ce160170-49d0-4811-b58e-cb4878d05f83',
                                pay_frequency: 'UNKNOWN',
                                start_date: '2024-08-12',
                                total_amount: 500,
                                transaction_count: 1,
                              },
                              {
                                account_id: 'G1L9oybBrKSMPmBdPzXoFN8oo16rqqC6PwkA5',
                                end_date: '2024-08-21',
                                historical_summary: [
                                  {
                                    end_date: '2024-08-21',
                                    iso_currency_code: 'USD',
                                    start_date: '2024-08-06',
                                    total_amount: 240.24,
                                    total_amounts: [
                                      {
                                        amount: 240.24,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: 120.12,
                                        check_number: null,
                                        date: '2024-08-07',
                                        iso_currency_code: 'USD',
                                        name: 'TEXAS OAG CHILD SUPPORT',
                                        original_description: 'TEXAS OAG CHILD SUPPORT',
                                        transaction_id: 'EZMmvwREqlSGmlRam7bzFKyBll3kJjU4xKm1w',
                                        unofficial_currency_code: null,
                                      },
                                      {
                                        amount: 120.12,
                                        check_number: null,
                                        date: '2024-08-21',
                                        iso_currency_code: 'USD',
                                        name: 'TEXAS OAG CHILD SUPPORT',
                                        original_description: 'TEXAS OAG CHILD SUPPORT',
                                        transaction_id: 'b7dkg6eQbPFQeRvVeZlxcqxZooa7nWSmb47dj',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                ],
                                income_category: 'CHILD_SUPPORT',
                                income_description: 'TEXAS OAG CHILD SUPPORT',
                                income_source_id: 'c8e1576e-9de4-47b4-ad55-3f7b068cc863',
                                pay_frequency: 'UNKNOWN',
                                start_date: '2024-08-07',
                                total_amount: 240.24,
                                transaction_count: 2,
                              },
                            ],
                            institution_id: 'ins_20',
                            institution_name: 'Citizens Bank',
                            item_id: 'L8EKo4GydxSKmJQGmXyPuDkeNn4rg9fP3MKLv',
                            last_updated_time: '2024-08-21T18:10:47.367335Z',
                          },
                        ],
                      },
                    ],
                    request_id: 'MLM1fFu4fbVg7KR',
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
      externalDocs: { url: '/api/products/income/#creditbank_incomeget' },
      operationId: 'creditBankIncomeGet',
      description:
        '`/credit/bank_income/get` returns the bank income report(s) for a specified user. A single report corresponds to all institutions linked in a single Link session. To include multiple institutions in a single report, use [Multi-Item Link](https://plaid.com/docs/link/multi-item-link). To return older reports, use the `options.count` field.',
    }),
    validator('json', toStandardSchemaV1(CreditBankIncomeGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/pdf/get',
    describeRoute({
      summary:
        'Retrieve information from the bank accounts used for income verification in PDF format',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'A PDF of the Bank Income Report',
          content: {
            'application/pdf': {
              schema: resolver(toStandardSchemaV1(CreditBankIncomePDFGetResponseSchema)),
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
      externalDocs: { url: '/api/products/income/#creditbank_incomepdfget' },
      operationId: 'creditBankIncomePdfGet',
      description:
        '`/credit/bank_income/pdf/get` returns the most recent bank income report for a specified user in PDF format.  A single report corresponds to all institutions linked in a single Link session. To include multiple institutions in a single report, use [Multi-Item Link](https://plaid.com/docs/link/multi-item-link).',
    }),
    validator('json', toStandardSchemaV1(CreditBankIncomePDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/refresh',
    describeRoute({
      summary: "Refresh a user's bank income information",
      tags: ['plaid'],
      externalDocs: { url: '/api/products/income/#creditbank_incomerefresh' },
      operationId: 'creditBankIncomeRefresh',
      deprecated: true,
      description:
        "`/credit/bank_income/refresh` is deprecated. The backend implementation was removed (returns an `Unimplemented` error at runtime), and the endpoint is no longer part of the documented API surface. To refresh Bank Income data for an existing user, send the user through Link's update mode so they can confirm their income sources. For a fully backend refresh, migrate to CRA Income Insights and call `/cra/check_report/create`.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditBankIncomeRefreshResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'LhQf0THi8SH1yJm' } } },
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
    }),
    validator('json', toStandardSchemaV1(CreditBankIncomeRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/webhook/update',
    describeRoute({
      summary: "Subscribe and unsubscribe to proactive notifications for a user's income profile",
      tags: ['plaid'],
      externalDocs: { url: '/api/products/income/#creditbank_incomewebhookupdate' },
      operationId: 'creditBankIncomeWebhookUpdate',
      deprecated: true,
      description:
        '`/credit/bank_income/webhook/update` is deprecated and no longer available; requests return an `INVALID_REQUEST` error with code `NOT_FOUND`.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditBankIncomeWebhookUpdateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'LhQf0THi8SH1yJm' } } },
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
    }),
    validator('json', toStandardSchemaV1(CreditBankIncomeWebhookUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/parsing_config/update',
    describeRoute({
      summary: 'Update the parsing configuration for a document income verification',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/income/#creditpayroll_incomeparsing_configupdate' },
      operationId: 'creditPayrollIncomeParsingConfigUpdate',
      description:
        '`/credit/payroll_income/parsing_config/update` updates the parsing configuration for a document income verification.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CreditPayrollIncomeParsingConfigUpdateResponseSchema),
              ),
              examples: { 'example-1': { value: { request_id: 'LhQf0THi8SH1yJm' } } },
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
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomeParsingConfigUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_statements/uploads/get',
    describeRoute({
      summary: "Retrieve data for a user's uploaded bank statements",
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditBankStatementsUploadsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                        bank_statements: [
                          {
                            transactions: [
                              {
                                amount: -1000,
                                date: '2023-01-01',
                                original_description: 'PAYCHECK',
                                account_id: 'c6778d3f-e44c-4348-874e-71507c1ac12d',
                              },
                            ],
                            document_metadata: {
                              document_type: 'BANK_STATEMENT',
                              name: 'statement_01.pdf',
                              status: 'PROCESSING_COMPLETE',
                              download_url: null,
                              page_count: 2,
                            },
                            document_id: '2jkflanbd',
                            bank_accounts: [
                              {
                                name: 'CHASE CHECKING',
                                bank_name: 'CHASE',
                                account_type: 'CHECKING',
                                account_number: '000009752',
                                account_id: 'c6778d3f-e44c-4348-874e-71507c1ac12d',
                                owner: {
                                  name: 'JANE DOE',
                                  address: {
                                    postal_code: '94133',
                                    country: 'US',
                                    region: 'CA',
                                    city: 'SAN FRANCISCO',
                                    street: '2140 TAYLOR ST',
                                  },
                                },
                                periods: [
                                  {
                                    start_date: '2023-01-01',
                                    end_date: '2023-02-01',
                                    starting_balance: 2500,
                                    ending_balance: 3500,
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                        status: { processing_status: 'PROCESSING_COMPLETE' },
                        updated_at: '2023-02-01T21:14:54Z',
                      },
                    ],
                    request_id: 'LhQf0THi8SH1yJm',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      externalDocs: { url: '/api/products/income/#creditbank_statementsuploadsget' },
      operationId: 'creditBankStatementsUploadsGet',
      description:
        '`/credit/bank_statements/uploads/get` returns parsed data from bank statements uploaded by users as part of the Document Income flow. If your account is not enabled for Document Parsing, contact your account manager to request access.',
    }),
    validator('json', toStandardSchemaV1(CreditBankStatementsUploadsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/get',
    describeRoute({
      summary: "Retrieve a user's payroll information",
      tags: ['plaid'],
      externalDocs: { url: '/api/products/income/#creditpayroll_incomeget' },
      operationId: 'creditPayrollIncomeGet',
      description:
        'This endpoint gets payroll income information for a specific user, either as a result of the user connecting to their payroll provider or uploading a pay related document.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditPayrollIncomeGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                        institution_id: 'ins_92',
                        institution_name: 'ADP',
                        accounts: [
                          {
                            account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                            rate_of_pay: { pay_amount: 100000, pay_rate: 'ANNUAL' },
                            pay_frequency: 'BIWEEKLY',
                          },
                        ],
                        payroll_income: [
                          {
                            account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                            pay_stubs: [
                              {
                                deductions: {
                                  breakdown: [
                                    {
                                      current_amount: 123.45,
                                      description: 'taxes',
                                      iso_currency_code: 'USD',
                                      unofficial_currency_code: null,
                                      ytd_amount: 246.9,
                                    },
                                  ],
                                  total: {
                                    current_amount: 123.45,
                                    iso_currency_code: 'USD',
                                    unofficial_currency_code: null,
                                    ytd_amount: 246.9,
                                  },
                                },
                                document_metadata: {
                                  document_type: 'PAYSTUB',
                                  name: 'paystub.pdf',
                                  status: 'PROCESSING_COMPLETE',
                                  download_url: null,
                                },
                                document_id: '2jkflanbd',
                                earnings: {
                                  breakdown: [
                                    {
                                      canonical_description: 'REGULAR_PAY',
                                      current_amount: 200.22,
                                      description: 'salary earned',
                                      hours: 80,
                                      iso_currency_code: 'USD',
                                      rate: null,
                                      unofficial_currency_code: null,
                                      ytd_amount: 400.44,
                                    },
                                    {
                                      canonical_description: 'BONUS',
                                      current_amount: 100,
                                      description: 'bonus earned',
                                      hours: null,
                                      iso_currency_code: 'USD',
                                      rate: null,
                                      unofficial_currency_code: null,
                                      ytd_amount: 100,
                                    },
                                  ],
                                  total: {
                                    current_amount: 300.22,
                                    hours: 160,
                                    iso_currency_code: 'USD',
                                    unofficial_currency_code: null,
                                    ytd_amount: 500.44,
                                  },
                                },
                                employee: {
                                  address: {
                                    city: 'SAN FRANCISCO',
                                    country: 'US',
                                    postal_code: '94133',
                                    region: 'CA',
                                    street: '2140 TAYLOR ST',
                                  },
                                  name: 'ANNA CHARLESTON',
                                  marital_status: 'SINGLE',
                                  taxpayer_id: { id_type: 'SSN', id_mask: '3333' },
                                },
                                employer: {
                                  name: 'PLAID INC',
                                  address: {
                                    city: 'SAN FRANCISCO',
                                    country: 'US',
                                    postal_code: '94111',
                                    region: 'CA',
                                    street: '1098 HARRISON ST',
                                  },
                                },
                                net_pay: {
                                  current_amount: 123.34,
                                  description: 'TOTAL NET PAY',
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                  ytd_amount: 253.54,
                                },
                                pay_period_details: {
                                  distribution_breakdown: [
                                    {
                                      account_name: 'Big time checking',
                                      bank_name: 'bank of plaid',
                                      current_amount: 176.77,
                                      iso_currency_code: 'USD',
                                      mask: '1223',
                                      type: 'checking',
                                      unofficial_currency_code: null,
                                    },
                                  ],
                                  end_date: '2020-12-15',
                                  gross_earnings: 4500,
                                  iso_currency_code: 'USD',
                                  pay_amount: 1490.21,
                                  pay_date: '2020-12-15',
                                  pay_frequency: 'BIWEEKLY',
                                  start_date: '2020-12-01',
                                  unofficial_currency_code: null,
                                },
                              },
                            ],
                            w2s: [
                              {
                                allocated_tips: '1000',
                                box_12: [{ amount: '200', code: 'AA' }],
                                box_9: 'box9',
                                dependent_care_benefits: '1000',
                                document_metadata: {
                                  document_type: 'US_TAX_W2',
                                  download_url: null,
                                  name: 'w_2.pdf',
                                  status: 'PROCESSING_COMPLETE',
                                },
                                document_id: '1pkflebk4',
                                employee: {
                                  address: {
                                    city: 'San Francisco',
                                    country: 'US',
                                    postal_code: '94103',
                                    region: 'CA',
                                    street: '1234 Grand St',
                                  },
                                  name: 'Josie Georgia Harrison',
                                  marital_status: 'SINGLE',
                                  taxpayer_id: { id_type: 'SSN', id_mask: '1234' },
                                },
                                employer: {
                                  address: {
                                    city: 'New York',
                                    country: 'US',
                                    postal_code: '10010',
                                    region: 'NY',
                                    street: '456 Main St',
                                  },
                                  name: 'Acme Inc',
                                },
                                employer_id_number: '12-1234567',
                                federal_income_tax_withheld: '1000',
                                medicare_tax_withheld: '1000',
                                medicare_wages_and_tips: '1000',
                                nonqualified_plans: '1000',
                                other: 'other',
                                retirement_plan: 'CHECKED',
                                social_security_tax_withheld: '1000',
                                social_security_tips: '1000',
                                social_security_wages: '1000',
                                state_and_local_wages: [
                                  {
                                    employer_state_id_number: '11111111111AAA',
                                    local_income_tax: '200',
                                    local_wages_tips: '200',
                                    locality_name: 'local',
                                    state: 'UT',
                                    state_income_tax: '200',
                                    state_wages_tips: '200',
                                  },
                                ],
                                statutory_employee: 'CHECKED',
                                tax_year: '2020',
                                third_party_sick_pay: 'CHECKED',
                                wages_tips_other_comp: '1000',
                              },
                            ],
                            form1099s: [
                              {
                                april_amount: null,
                                august_amount: null,
                                card_not_present_transaction: null,
                                crop_insurance_proceeds: 1000,
                                december_amount: null,
                                document_id: 'mvMZ59Z2a5',
                                document_metadata: {
                                  document_type: 'US_TAX_1099_MISC',
                                  download_url: null,
                                  name: 'form_1099_misc.pdf',
                                  status: 'PROCESSING_COMPLETE',
                                },
                                excess_golden_parachute_payments: 1000,
                                february_amount: null,
                                federal_income_tax_withheld: 1000,
                                filer: {
                                  address: {
                                    city: null,
                                    country: null,
                                    postal_code: null,
                                    region: null,
                                    street: null,
                                  },
                                  name: null,
                                  tin: null,
                                  type: null,
                                },
                                fishing_boat_proceeds: 1000,
                                form_1099_type: 'FORM_1099_TYPE_MISC',
                                gross_amount: 1000,
                                gross_proceeds_paid_to_an_attorney: 1000,
                                january_amount: null,
                                july_amount: null,
                                june_amount: null,
                                march_amount: null,
                                may_amount: null,
                                medical_and_healthcare_payments: 1000,
                                merchant_category_code: null,
                                nonemployee_compensation: 1000,
                                november_amount: null,
                                number_of_payment_transactions: null,
                                october_amount: null,
                                other_income: 1000,
                                payer: {
                                  address: {
                                    city: 'SAN FRANCISCO',
                                    country: 'US',
                                    postal_code: '94111',
                                    region: 'CA',
                                    street: '1098 HARRISON ST',
                                  },
                                  name: 'PLAID INC',
                                  telephone_number: '(123)456-7890',
                                  tin: '12-3456789',
                                },
                                payer_made_direct_sales_of_5000_or_more_of_consumer_products_to_buyer:
                                  null,
                                payer_state_number: 'CA 12345',
                                payer_state_number_lower: null,
                                primary_state: null,
                                primary_state_id: 'CA 12345',
                                primary_state_income_tax: 1000,
                                pse_name: null,
                                pse_telephone_number: null,
                                recipient: {
                                  account_number: '45678',
                                  address: {
                                    city: 'SAN FRANCISCO',
                                    country: 'US',
                                    postal_code: '94133',
                                    region: 'CA',
                                    street: '2140 TAYLOR ST',
                                  },
                                  facta_filing_requirement: 'CHECKED',
                                  name: 'Josie Georgia Harrison',
                                  second_tin_exists: 'NOT CHECKED',
                                  tin: '12-3456789',
                                },
                                rents: 1000,
                                royalties: 1000,
                                secondary_state: null,
                                secondary_state_id: null,
                                secondary_state_income_tax: null,
                                section_409a_deferrals: 1000,
                                section_409a_income: 1000,
                                september_amount: null,
                                state_income: 1000,
                                state_income_lower: null,
                                state_tax_withheld: 1000,
                                state_tax_withheld_lower: null,
                                substitute_payments_in_lieu_of_dividends_or_interest: null,
                                tax_year: '2022',
                                transactions_reported: null,
                              },
                            ],
                            i20s: [
                              {
                                student: {
                                  given_name: 'Josie',
                                  surname_primary_name: 'Harrison',
                                  passport_name: 'Josie Georgia Harrison',
                                  preferred_name: 'Josie',
                                  school_name: 'Plaid University',
                                  program_start_date: '2022-08-22',
                                  program_end_date: '2024-05-15',
                                },
                                personal_funds: 10000,
                                on_campus_employment: 5000,
                                funds_from_this_school: 15000,
                                students_funding_total: 30000,
                                funds_from_another_source: 0,
                                estimated_average_costs_total: 28000,
                                estimated_average_living_expenses: 12000,
                                students_funding_period_months: 9,
                                estimated_average_costs_period_months: 9,
                              },
                            ],
                          },
                        ],
                        status: { processing_status: 'PROCESSING_COMPLETE' },
                        updated_at: '2022-08-02T21:14:54Z',
                      },
                    ],
                    request_id: '2pxQ59buGdsHRef',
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
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomeGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/risk_signals/get',
    describeRoute({
      summary: "Retrieve fraud insights for a user's manually uploaded document(s).",
      tags: ['plaid'],
      externalDocs: { url: '/api/products/income/#creditpayroll_incomerisk_signalsget' },
      operationId: 'creditPayrollIncomeRiskSignalsGet',
      description:
        '`/credit/payroll_income/risk_signals/get` can be used as part of the Document Income flow to assess a user-uploaded document for signs of potential fraud or tampering. It returns a risk score for each uploaded document that indicates the likelihood of the document being fraudulent, in addition to details on the individual risk signals contributing to the score.\n\nTo trigger risk signal generation for an Item, call `/link/token/create` with `parsing_config` set to include `risk_signals`, or call `/credit/payroll_income/parsing_config/update`. Once risk signal generation has been triggered, `/credit/payroll_income/risk_signals/get` can be called at any time after the `INCOME_VERIFICATION_RISK_SIGNALS` webhook has been fired.\n\n`/credit/payroll_income/risk_signals/get` is offered as an add-on to Document Income and is billed separately. To request access to this endpoint, submit a product access request or contact your Plaid account manager.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditPayrollIncomeRiskSignalsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        item_id: 'testItemID',
                        verification_risk_signals: [
                          {
                            account_id: null,
                            multi_document_risk_signals: [],
                            single_document_risk_signals: [
                              {
                                document_reference: {
                                  document_id: 'lRepoQjxlJ1nz',
                                  document_name: 'Paystub.pdf',
                                  file_type: 'TRUE_PDF',
                                },
                                risk_summary: { risk_score: 70 },
                                risk_signals: [
                                  {
                                    actual_value: '0.00',
                                    expected_value: '25.09',
                                    field: null,
                                    signal_description: null,
                                    has_fraud_risk: true,
                                    type: 'MASKING',
                                    page_number: 1,
                                    institution_metadata: { item_id: 'testItemID' },
                                  },
                                  {
                                    actual_value: null,
                                    expected_value: null,
                                    field: null,
                                    signal_description:
                                      'Creation date and modification date do not match',
                                    has_fraud_risk: true,
                                    institution_metadata: null,
                                    type: 'METADATA_DATES_OUTSIDE_WINDOW',
                                    page_number: 0,
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                    request_id: 'LhQf0THi8SH1yJm',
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
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomeRiskSignalsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/precheck',
    describeRoute({
      deprecated: true,
      summary: 'Check income verification eligibility and optimize conversion',
      tags: ['plaid'],
      operationId: 'creditPayrollIncomePrecheck',
      externalDocs: { url: '/api/products/income/#creditpayroll_incomeprecheck' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditPayrollIncomePrecheckResponseSchema)),
              examples: {
                'example-1': { value: { request_id: 'lMjeOeu9X1VUh1F', confidence: 'HIGH' } },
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
      description:
        '`/credit/payroll_income/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification. If the user is eligible for digital verification, that information will be associated with the user token, and in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing `employer` data will increase the chance of receiving a useful result.\n\nWhen testing in Sandbox, you can control the results by providing special test values in the `access_tokens` field. `access_good` and `access_bad` will result in `HIGH` and `LOW` confidence values, respectively. Any other valid Sandbox access token will result in `UNKNOWN` confidence; other strings return an `INVALID_ACCESS_TOKEN` error.',
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomePrecheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/employment/get',
    describeRoute({
      summary: "Retrieve a summary of an individual's employment information",
      tags: ['plaid'],
      operationId: 'creditEmploymentGet',
      externalDocs: { url: '/api/products/income/#creditemploymentget' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditEmploymentGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                        employments: [
                          {
                            account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                            status: 'ACTIVE',
                            start_date: '2020-01-01',
                            end_date: null,
                            employer: { name: 'Plaid Inc' },
                            title: 'Software Engineer',
                            platform_ids: {
                              employee_id: '1234567',
                              position_id: '8888',
                              payroll_id: '1234567',
                            },
                            employee_type: 'FULL_TIME',
                            last_paystub_date: '2022-01-15',
                          },
                        ],
                      },
                    ],
                    request_id: 'LhQf0THi8SH1yJm',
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
      description:
        "`/credit/employment/get` returns a list of items with employment information from a user's payroll provider that was verified by an end user.",
    }),
    validator('json', toStandardSchemaV1(CreditEmploymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh a digital payroll income verification',
      externalDocs: { url: '/api/products/income/#creditpayroll_incomerefresh' },
      operationId: 'creditPayrollIncomeRefresh',
      description:
        '`/credit/payroll_income/refresh` refreshes a given digital payroll income verification.',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditPayrollIncomeRefreshResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'nTkbCH41HYmpbm5',
                    verification_refresh_status: 'VERIFICATION_REFRESH_SUCCESSFUL',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomeRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/create',
    describeRoute({
      summary: 'Create a relay token to share an Asset Report with a partner client',
      tags: ['plaid'],
      operationId: 'creditRelayCreate',
      externalDocs: { url: '/api/products/assets/#creditrelaycreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditRelayCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    relay_token: 'credit-relay-production-8218d5f8-6d6d-403d-92f5-13a9afaa4398',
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
      description:
        "Plaid can share an Asset Report directly with a participating third party on your behalf. The shared Asset Report is the exact same Asset Report originally created in `/asset_report/create`.\n\nTo grant a third party access to an Asset Report, use the `/credit/relay/create` endpoint to create a `relay_token` and then pass that token to your third party. Each third party has its own `secondary_client_id`; for example, `ce5bd328dcd34123456`. You'll need to create a separate `relay_token` for each third party that needs access to the report on your behalf.",
    }),
    validator('json', toStandardSchemaV1(CreditRelayCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/get',
    describeRoute({
      summary: 'Retrieve the reports associated with a relay token that was shared with you',
      tags: ['plaid'],
      operationId: 'creditRelayGet',
      externalDocs: { url: '/api/products/assets/#creditrelayget' },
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
      description:
        '`/credit/relay/get` allows third parties to receive a report that was shared with them, using a `relay_token` that was created by the report owner.',
    }),
    validator('json', toStandardSchemaV1(CreditRelayGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/pdf/get',
    describeRoute({
      summary:
        'Retrieve the PDF reports associated with a relay token that was shared with you (beta)',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'A PDF of the Asset Report',
          content: {
            'application/pdf': {
              schema: resolver(toStandardSchemaV1(CreditRelayPDFGetResponseSchema)),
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
      operationId: 'creditRelayPdfGet',
      externalDocs: { url: '/api/products/assets/#creditrelaypdfget' },
      description:
        '`/credit/relay/pdf/get` allows third parties to receive a PDF report that was shared with them, using a `relay_token` that was created by the report owner.\n\nThe `/credit/relay/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/credit/relay/pdf/get`, you must first create the Asset Report using `/credit/relay/create` and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nThe response to `/credit/relay/pdf/get` is the PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
    }),
    validator('json', toStandardSchemaV1(CreditRelayPDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh a report of a relay token',
      externalDocs: { url: '/api/products/assets/#creditrelayrefresh' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditRelayRefreshResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    relay_token: 'credit-relay-sandbox-8218d5f8-6d6d-403d-92f5-13a9afaa4398',
                    request_id: 'NBZaq',
                    asset_report_id: 'bf3a0490-344c-4620-a219-2693162e4b1d',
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
      operationId: 'creditRelayRefresh',
      description:
        'The `/credit/relay/refresh` endpoint allows third parties to refresh a report that was relayed to them, using a `relay_token` that was created by the report owner. A new report will be created with the original report parameters, but with the most recent data available based on the `days_requested` value of the original report.',
    }),
    validator('json', toStandardSchemaV1(CreditRelayRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove relay token',
      externalDocs: { url: '/api/products/assets/#creditrelayremove' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditRelayRemoveResponseSchema)),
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
      operationId: 'creditRelayRemove',
      description:
        'The `/credit/relay/remove` endpoint allows you to invalidate a `relay_token`. The third party holding the token will no longer be able to access or refresh the reports which the `relay_token` gives access to. The original report, associated Items, and other relay tokens that provide access to the same report are not affected and will remain accessible after removing the given `relay_token`.',
    }),
    validator('json', toStandardSchemaV1(CreditRelayRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
