import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssetReportFreddieGetRequestSchema,
  AssetReportFreddieGetResponseSchema,
  AssetReportGetResponseSchema,
  CreditAuditCopyTokenCreateRequestSchema,
  CreditAuditCopyTokenCreateResponseSchema,
  CreditAuditCopyTokenRemoveRequestSchema,
  CreditAuditCopyTokenRemoveResponseSchema,
  CreditAuditCopyTokenUpdateRequestSchema,
  CreditAuditCopyTokenUpdateResponseSchema,
  CreditBankIncomeGetRequestSchema,
  CreditBankIncomeGetResponseSchema,
  CreditBankIncomePDFGetRequestSchema,
  CreditBankIncomePDFGetResponseSchema,
  CreditBankIncomeRefreshRequestSchema,
  CreditBankIncomeRefreshResponseSchema,
  CreditEmploymentGetRequestSchema,
  CreditEmploymentGetResponseSchema,
  CreditFreddieMacReportsGetRequestSchema,
  CreditFreddieMacReportsGetResponseSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomeGetResponseSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomePrecheckResponseSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditPayrollIncomeRefreshResponseSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayCreateResponseSchema,
  CreditRelayGetRequestSchema,
  CreditRelayRefreshRequestSchema,
  CreditRelayRefreshResponseSchema,
  CreditRelayRemoveRequestSchema,
  CreditRelayRemoveResponseSchema,
  CreditSessionsGetRequestSchema,
  CreditSessionsGetResponseSchema,
  PlaidErrorSchema,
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
    '/credit/asset_report/freddie_mac/get',
    describeRoute({
      description:
        "The `credit/asset_report/freddie_mac/get` endpoint retrieves the Asset Report in Freddie Mac's JSON format.",
      externalDocs: { url: '/none/' },
      operationId: 'creditAssetReportFreddieMacGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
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
                          STATUSES: { STATUS: { StatusCode: 'success', StatusDescription: null } },
                          VERIFICATION_OF_ASSET: {
                            REPORTING_INFORMATION: {
                              ReportingInformationIdentifier: 'a-prod-kol4xb5y4nf2zecqalb2d55mze',
                            },
                            SERVICE_PRODUCT_FULFILLMENT: {
                              SERVICE_PRODUCT_FULFILLMENT_DETAIL: {
                                ServiceProductFulfillmentIdentifier: 'VOA',
                                VendorOrderIdentifier: 'PLAD',
                              },
                            },
                            VERIFICATION_OF_ASSET_RESPONSE: {
                              ASSETS: {
                                ASSET: [
                                  {
                                    ASSET_DETAIL: {
                                      AssetAccountIdentifier: '3847',
                                      AssetAsOfDate: '2022-07-27',
                                      AssetAvailableBalanceAmount: 2073.99,
                                      AssetCurrentBalanceAmount: 2007.09,
                                      AssetDaysRequestedCount: 61,
                                      AssetDescription: 'Unlimited Cash Rewards Visa Signature',
                                      AssetOwnershipType: null,
                                      AssetType: 'Other',
                                      AssetTypeAdditionalDescription: 'credit card',
                                      AssetUniqueIdentifier: 'c251a55e-c503-471b-a3b1-11a9243bc189',
                                    },
                                    ASSET_HOLDER: { NAME: { FullName: 'Wells Fargo' } },
                                    ASSET_OWNERS: {
                                      ASSET_OWNER: [
                                        { AssetOwnerText: 'Alberta Bobbeth Charleson' },
                                      ],
                                    },
                                    ASSET_TRANSACTIONS: {
                                      ASSET_TRANSACTION: [
                                        {
                                          ASSET_TRANSACTION_DESCRIPTON: [
                                            {
                                              AssetTransactionDescription:
                                                'TONYS PIZZA NAPOLETANA SAN FRANCISCOCA',
                                            },
                                          ],
                                          ASSET_TRANSACTION_DETAIL: {
                                            AssetTransactionAmount: 34.43,
                                            AssetTransactionCategoryType: 'FoodDining',
                                            AssetTransactionDate: '2022-07-19',
                                            AssetTransactionPaidByName: null,
                                            AssetTransactionPostDate: '2022-07-19',
                                            AssetTransactionType: 'Debit',
                                            AssetTransactionTypeAdditionalDescription: null,
                                            AssetTransactionUniqueIdentifier:
                                              '7jagxo9Eq6cXPKM8eMNJUgeeNnbgQdSDw6zgN',
                                            FinancialInstitutionTransactionIdentifier: null,
                                          },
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
                        },
                      },
                    },
                    SchemaVersion: 1,
                    request_id: 'eYupqX1mZkEuQRx',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AssetReportFreddieGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Retrieve an Asset Report with Freddie Mac format. Only Freddie Mac can use this endpoint.',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AssetReportFreddieGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/create',
    describeRoute({
      description:
        'Plaid can create an Audit Copy token of an Asset Report and/or Income Report to share with participating Government Sponsored Entity (GSE). If you participate in the Day 1 Certainty™ program, Plaid can supply an Audit Copy token directly to Fannie Mae on your behalf. An Audit Copy token contains the same underlying data as the Asset Report and/or Income Report (result of /credit/payroll_income/get).\n\nUse the `/credit/audit_copy_token/create` endpoint to create an `audit_copy_token` and then pass that token to the GSE who needs access.',
      externalDocs: { url: '/api/products/income/#creditaudit_copy_tokencreate' },
      operationId: 'creditAuditCopyTokenCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    audit_copy_token: 'a-production-3tau2cwvybdvrhucaaai27ulu4',
                    request_id: 'Iam3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditAuditCopyTokenCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Asset or Income Report Audit Copy Token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditAuditCopyTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/remove',
    describeRoute({
      description:
        'The `/credit/audit_copy_token/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Report data and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
      externalDocs: { url: '/api/products/income/#creditaudit_copy_tokenremove' },
      operationId: 'creditReportAuditCopyRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { removed: true, request_id: 'm8MDnv9okwxFNBV' } },
              },
              schema: resolver(toStandardSchemaV1(CreditAuditCopyTokenRemoveResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Remove an Audit Copy token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditAuditCopyTokenRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/update',
    describeRoute({
      description:
        'The `/credit/audit_copy_token/update` endpoint updates the Audit Copy Token by adding the report tokens in the `report_tokens` field to the `audit_copy_token`. If the Audit Copy Token already contains a report of a certain type, it will be replaced with the token provided in the `report_tokens` field.',
      externalDocs: { url: '/none/' },
      operationId: 'creditAuditCopyTokenUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { request_id: 'eYupqX1mZkEuQRx', updated: true } },
              },
              schema: resolver(toStandardSchemaV1(CreditAuditCopyTokenUpdateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update an Audit Copy Token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditAuditCopyTokenUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/get',
    describeRoute({
      description:
        '`/credit/bank_income/get` returns the bank income report(s) for a specified user.',
      externalDocs: { url: '/api/products/income/#creditbank_incomeget' },
      operationId: 'creditBankIncomeGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    bank_income: [
                      {
                        bank_income_id: 'abc123',
                        bank_income_summary: {
                          end_date: '2022-01-15',
                          historical_summary: [
                            {
                              end_date: '2021-11-30',
                              iso_currency_code: 'USD',
                              start_date: '2021-11-02',
                              total_amount: 100,
                              total_amounts: [
                                {
                                  amount: 100,
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              transactions: [
                                {
                                  amount: -100,
                                  check_number: null,
                                  date: '2021-11-15',
                                  iso_currency_code: 'USD',
                                  name: '“PLAID_INC_DIRECT_DEP_PPD”',
                                  original_description: 'PLAID_INC_DIRECT_DEP_PPD 123',
                                  pending: false,
                                  transaction_id: '6RddrWNwE1uM63Ex5GKLhzlBl76aAZfgzlQNm',
                                  unofficial_currency_code: null,
                                },
                              ],
                              unofficial_currency_code: null,
                            },
                            {
                              end_date: '2021-12-31',
                              iso_currency_code: 'USD',
                              start_date: '2021-12-01',
                              total_amount: 100,
                              total_amounts: [
                                {
                                  amount: 100,
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              transactions: [
                                {
                                  amount: -100,
                                  check_number: null,
                                  date: '2021-12-15',
                                  iso_currency_code: 'USD',
                                  name: '“PLAID_INC_DIRECT_DEP_PPD”',
                                  original_description: 'PLAID_INC_DIRECT_DEP_PPD 123',
                                  pending: false,
                                  transaction_id: '7BddrWNwE1uM63Ex5GKLhzlBl82aAZfgzlCBl',
                                  unofficial_currency_code: null,
                                },
                              ],
                              unofficial_currency_code: null,
                            },
                            {
                              end_date: '2021-01-31',
                              iso_currency_code: 'USD',
                              start_date: '2022-01-01',
                              total_amount: 100,
                              total_amounts: [
                                {
                                  amount: 100,
                                  iso_currency_code: 'USD',
                                  unofficial_currency_code: null,
                                },
                              ],
                              transactions: [
                                {
                                  amount: -100,
                                  check_number: null,
                                  date: '2022-01-31',
                                  iso_currency_code: 'USD',
                                  name: '“PLAID_INC_DIRECT_DEP_PPD”',
                                  original_description: 'PLAID_INC_DIRECT_DEP_PPD 123',
                                  pending: false,
                                  transaction_id: '9FddrWNwE1uM95Ex5GKLhzlBl76aAZfgzlNQr',
                                  unofficial_currency_code: null,
                                },
                              ],
                              unofficial_currency_code: null,
                            },
                          ],
                          income_categories_count: 1,
                          income_sources_count: 1,
                          income_transactions_count: 1,
                          iso_currency_code: 'USD',
                          start_date: '2021-11-15',
                          total_amount: 300,
                          total_amounts: [
                            {
                              amount: 300,
                              iso_currency_code: 'USD',
                              unofficial_currency_code: null,
                            },
                          ],
                          unofficial_currency_code: null,
                        },
                        days_requested: 90,
                        generated_time: '2022-01-31T22:47:53Z',
                        items: [
                          {
                            bank_income_accounts: [
                              {
                                account_id: '“GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9”',
                                mask: '8888',
                                name: 'Plaid Checking Account',
                                official_name: 'Plaid Checking Account',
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
                                subtype: 'checking',
                                type: 'depository',
                              },
                            ],
                            bank_income_sources: [
                              {
                                account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                                end_date: '2022-01-15',
                                historical_summary: [
                                  {
                                    end_date: '2021-11-30',
                                    iso_currency_code: 'USD',
                                    start_date: '2021-11-02',
                                    total_amount: 100,
                                    total_amounts: [
                                      {
                                        amount: 100,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: -100,
                                        check_number: null,
                                        date: '2021-11-15',
                                        iso_currency_code: 'USD',
                                        name: '“PLAID_INC_DIRECT_DEP_PPD”',
                                        original_description: 'PLAID_INC_DIRECT_DEP_PPD 123',
                                        pending: false,
                                        transaction_id: '6RddrWNwE1uM63Ex5GKLhzlBl76aAZfgzlQNm',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                  {
                                    end_date: '2021-12-31',
                                    iso_currency_code: 'USD',
                                    start_date: '2021-12-01',
                                    total_amount: 100,
                                    total_amounts: [
                                      {
                                        amount: 100,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: -100,
                                        check_number: null,
                                        date: '2021-12-15',
                                        iso_currency_code: 'USD',
                                        name: '“PLAID_INC_DIRECT_DEP_PPD”',
                                        original_description: 'PLAID_INC_DIRECT_DEP_PPD 123',
                                        pending: false,
                                        transaction_id: '7BddrWNwE1uM63Ex5GKLhzlBl82aAZfgzlCBl',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                  {
                                    end_date: '2021-01-31',
                                    iso_currency_code: 'USD',
                                    start_date: '2022-01-01',
                                    total_amount: 100,
                                    total_amounts: [
                                      {
                                        amount: 100,
                                        iso_currency_code: 'USD',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    transactions: [
                                      {
                                        amount: -100,
                                        check_number: null,
                                        date: '2022-01-31',
                                        iso_currency_code: 'USD',
                                        name: '“PLAID_INC_DIRECT_DEP_PPD”',
                                        original_description: 'PLAID_INC_DIRECT_DEP_PPD 123',
                                        pending: false,
                                        transaction_id: '9FddrWNwE1uM95Ex5GKLhzlBl76aAZfgzlNQr',
                                        unofficial_currency_code: null,
                                      },
                                    ],
                                    unofficial_currency_code: null,
                                  },
                                ],
                                income_category: 'SALARY',
                                income_description: '“PLAID_INC_DIRECT_DEP_PPD”',
                                income_source_id: '“f17efbdd-caab-4278-8ece-963511cd3d51”',
                                pay_frequency: 'MONTHLY',
                                start_date: '2021-11-15',
                                total_amount: 300,
                                transaction_count: 1,
                              },
                            ],
                            institution_id: 'ins_0',
                            institution_name: 'Plaid Bank',
                            item_id: '“eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6”',
                            last_updated_time: '2022-01-31T22:47:53Z',
                          },
                        ],
                        warnings: [],
                      },
                    ],
                    request_id: 'LhQf0THi8SH1yJm',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditBankIncomeGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve information from the bank accounts used for income verification',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditBankIncomeGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/pdf/get',
    describeRoute({
      description:
        '`/credit/bank_income/pdf/get` returns the most recent bank income report for a specified user in PDF format.',
      externalDocs: { url: '/api/products/income/#creditbank_incomepdfget' },
      operationId: 'creditBankIncomePdfGet',
      responses: {
        '200': {
          content: {
            'application/pdf': {
              schema: resolver(toStandardSchemaV1(CreditBankIncomePDFGetResponseSchema)),
            },
          },
          description: 'A PDF of the Bank Income Report',
        },
      },
      summary:
        'Retrieve information from the bank accounts used for income verification in PDF format',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditBankIncomePDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/refresh',
    describeRoute({
      description:
        '`/credit/bank_income/refresh` refreshes the bank income report data for a specific user.',
      externalDocs: { url: '/api/products/income/#creditbank_incomerefresh' },
      operationId: 'creditBankIncomeRefresh',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'LhQf0THi8SH1yJm' } } },
              schema: resolver(toStandardSchemaV1(CreditBankIncomeRefreshResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: "Refresh a user's bank income information",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditBankIncomeRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/employment/get',
    describeRoute({
      description:
        "`/credit/employment/get` returns a list of items with employment information from a user's payroll provider that was verified by an end user.",
      externalDocs: { url: '/api/products/income/#creditemploymentget' },
      operationId: 'creditEmploymentGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        employments: [
                          {
                            account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                            employee_type: 'FULL_TIME',
                            employer: { name: 'Plaid Inc' },
                            end_date: null,
                            last_paystub_date: '2022-01-15',
                            platform_ids: {
                              employee_id: '1234567',
                              payroll_id: '1234567',
                              position_id: '8888',
                            },
                            start_date: '2020-01-01',
                            status: 'ACTIVE',
                            title: 'Software Engineer',
                          },
                        ],
                        item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      },
                    ],
                    request_id: 'LhQf0THi8SH1yJm',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditEmploymentGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: "Retrieve a summary of an individual's employment information",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditEmploymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/freddie_mac/reports/get',
    describeRoute({
      description:
        'The `credit/asset_report/freddie_mac/get` endpoint retrieves the Verification of Assets and Verification of Employment reports.',
      externalDocs: { url: '/none/' },
      operationId: 'creditFreddieMacReportsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    VOA: {
                      DEAL: {
                        LOANS: {
                          LOAN: {
                            LOAN_IDENTIFIERS: {
                              LOAN_IDENTIFIER: [
                                { LoanIdentifier: '100016746', LoanIdentifierType: 'LenderLoan' },
                              ],
                            },
                            LoanRoleType: 'SubjectLoan',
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
                            STATUSES: {
                              STATUS: { StatusCode: 'success', StatusDescription: null },
                            },
                            VERIFICATION_OF_ASSET: [
                              {
                                REPORTING_INFORMATION: {
                                  ReportDateTime: '',
                                  ReportIdentifierType: 'ReportID',
                                  ReportingInformationIdentifier:
                                    'a-prod-kol4xb5y4nf2zecqalb2d55mze',
                                },
                                SERVICE_PRODUCT_FULFILLMENT: {
                                  SERVICE_PRODUCT_FULFILLMENT_DETAIL: {
                                    ServiceProductFulfillmentIdentifier: 'VOA',
                                    VendorOrderIdentifier: 'PLAD',
                                  },
                                },
                                VERIFICATION_OF_ASSET_RESPONSE: {
                                  ASSETS: {
                                    ASSET: [
                                      {
                                        ASSET_DETAIL: {
                                          AssetAccountIdentifier: '3847',
                                          AssetAsOfDate: '2022-07-27',
                                          AssetAvailableBalanceAmount: 2073.99,
                                          AssetCurrentBalanceAmount: 2007.09,
                                          AssetDaysRequestedCount: 61,
                                          AssetDescription: 'Unlimited Cash Rewards Visa Signature',
                                          AssetOwnershipType: null,
                                          AssetType: 'Other',
                                          AssetTypeAdditionalDescription: 'credit card',
                                          AssetUniqueIdentifier:
                                            'c251a55e-c503-471b-a3b1-11a9243bc189',
                                        },
                                        ASSET_HOLDER: { NAME: { FullName: 'Wells Fargo' } },
                                        ASSET_OWNERS: {
                                          ASSET_OWNER: [
                                            { AssetOwnerText: 'Alberta Bobbeth Charleson' },
                                          ],
                                        },
                                        ASSET_TRANSACTIONS: {
                                          ASSET_TRANSACTION: [
                                            {
                                              ASSET_TRANSACTION_DESCRIPTION: [
                                                {
                                                  AssetTransactionDescription:
                                                    'TONYS PIZZA NAPOLETANA SAN FRANCISCOCA',
                                                },
                                              ],
                                              ASSET_TRANSACTION_DETAIL: {
                                                AssetTransactionAmount: 34.43,
                                                AssetTransactionCategoryType: 'FoodDining',
                                                AssetTransactionDate: '2022-07-19',
                                                AssetTransactionPaidByName: null,
                                                AssetTransactionPostDate: '2022-07-19',
                                                AssetTransactionType: 'Debit',
                                                AssetTransactionTypeAdditionalDescription: null,
                                                AssetTransactionUniqueIdentifier:
                                                  '7jagxo9Eq6cXPKM8eMNJUgeeNnbgQdSDw6zgN',
                                                FinancialInstitutionTransactionIdentifier: null,
                                              },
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
                          },
                        },
                      },
                      SchemaVersion: 2.4,
                    },
                    VOE: {
                      DEAL: {
                        LOANS: {
                          LOAN: {
                            LOAN_IDENTIFIERS: {
                              LOAN_IDENTIFIER: [
                                { LoanIdentifier: '100016746', LoanIdentifierType: 'LenderLoan' },
                              ],
                            },
                            LoanRoleType: 'SubjectLoan',
                          },
                        },
                        PARTIES: {
                          PARTY: [
                            {
                              INDIVIDUAL: {
                                NAME: { FirstName: 'John', LastName: 'Freddie', MiddleName: 'S' },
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
                            STATUSES: {
                              STATUS: { StatusCode: 'success', StatusDescription: null },
                            },
                            VERIFICATION_OF_ASSET: [
                              {
                                REPORTING_INFORMATION: {
                                  ReportDateTime: '',
                                  'ReportIdentifierType"': 'ReportID',
                                  ReportingInformationIdentifier:
                                    'a-prod-kol4xb5y4nf2zecqalb2d55mze',
                                },
                                SERVICE_PRODUCT_FULFILLMENT: {
                                  SERVICE_PRODUCT_FULFILLMENT_DETAIL: {
                                    ServiceProductFulfillmentIdentifier: 'VOETRANSACTIONS',
                                    VendorOrderIdentifier: 'PLAD',
                                  },
                                },
                                VERIFICATION_OF_ASSET_RESPONSE: {
                                  ASSETS: {
                                    ASSET: [
                                      {
                                        ASSET_DETAIL: {
                                          AssetAccountIdentifier: '3847',
                                          AssetAsOfDate: '2022-07-27',
                                          AssetDaysRequestedCount: 61,
                                          AssetDescription: 'Unlimited Cash Rewards Visa Signature',
                                          AssetOwnershipType: null,
                                          AssetType: 'Other',
                                          AssetTypeAdditionalDescription: 'credit card',
                                          AssetUniqueIdentifier:
                                            'c251a55e-c503-471b-a3b1-11a9243bc189',
                                        },
                                        ASSET_HOLDER: { NAME: { FullName: 'Wells Fargo' } },
                                        ASSET_OWNERS: {
                                          ASSET_OWNER: [
                                            { AssetOwnerText: 'Alberta Bobbeth Charleson' },
                                          ],
                                        },
                                        ASSET_TRANSACTIONS: {
                                          ASSET_TRANSACTION: [
                                            {
                                              ASSET_TRANSACTION_DESCRIPTION: [
                                                {
                                                  AssetTransactionDescription:
                                                    'TONYS PIZZA NAPOLETANA SAN FRANCISCOCA',
                                                },
                                              ],
                                              ASSET_TRANSACTION_DETAIL: {
                                                AssetTransactionCategoryType: 'FoodDining',
                                                AssetTransactionDate: '2022-07-19',
                                                AssetTransactionPaidByName: null,
                                                AssetTransactionPaidToName: null,
                                                AssetTransactionPostDate: '2022-07-19',
                                                AssetTransactionType: 'Debit',
                                                AssetTransactionTypeAdditionalDescription: null,
                                                AssetTransactionUniqueIdentifier:
                                                  '7jagxo9Eq6cXPKM8eMNJUgeeNnbgQdSDw6zgN',
                                                FinancialInstitutionTransactionIdentifier: null,
                                              },
                                            },
                                          ],
                                        },
                                      },
                                    ],
                                  },
                                },
                              },
                            ],
                          },
                        },
                      },
                      SchemaVersion: 2.5,
                    },
                    request_id: 'eYupqX1mZkEuQRx',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditFreddieMacReportsGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Retrieve an Asset Report with Freddie Mac format (aka VOA - Verification Of Assets), and a Verification Of Employment (VOE) report if this one is available. Only Freddie Mac can use this endpoint.',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditFreddieMacReportsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/get',
    describeRoute({
      description:
        'This endpoint gets payroll income information for a specific user, either as a result of the user connecting to their payroll provider or uploading a pay related document.',
      externalDocs: { url: '/api/products/income/#creditpayroll_incomeget' },
      operationId: 'creditPayrollIncomeGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        accounts: [
                          {
                            account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                            pay_frequency: 'BIWEEKLY',
                            rate_of_pay: { pay_amount: 100000, pay_rate: 'ANNUAL' },
                          },
                        ],
                        institution_id: 'ins_92',
                        institution_name: 'ADP',
                        item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                        payroll_income: [
                          {
                            account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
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
                                feburary_amount: null,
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
                                payer_made_direct_sales_of_500_or_more_of_consumer_products_to_buyer:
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
                                document_id: '2jkflanbd',
                                document_metadata: {
                                  document_type: 'PAYSTUB',
                                  download_url: null,
                                  name: 'paystub.pdf',
                                  status: 'PROCESSING_COMPLETE',
                                },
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
                                  marital_status: 'SINGLE',
                                  name: 'ANNA CHARLESTON',
                                  taxpayer_id: { id_mask: '3333', id_type: 'SSN' },
                                },
                                employer: {
                                  address: {
                                    city: 'SAN FRANCISCO',
                                    country: 'US',
                                    postal_code: '94111',
                                    region: 'CA',
                                    street: '1098 HARRISON ST',
                                  },
                                  name: 'PLAID INC',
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
                                document_id: '1pkflebk4',
                                document_metadata: {
                                  document_type: 'US_TAX_W2',
                                  download_url: null,
                                  name: 'w_2.pdf',
                                  status: 'PROCESSING_COMPLETE',
                                },
                                employee: {
                                  address: {
                                    city: 'San Francisco',
                                    country: 'US',
                                    postal_code: '94103',
                                    region: 'CA',
                                    street: '1234 Grand St',
                                  },
                                  marital_status: 'SINGLE',
                                  name: 'Josie Georgia Harrison',
                                  taxpayer_id: { id_mask: '1234', id_type: 'SSN' },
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
                                    local_wages_and_tips: '200',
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
              schema: resolver(toStandardSchemaV1(CreditPayrollIncomeGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: "Retrieve a user's payroll information",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomeGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/precheck',
    describeRoute({
      description:
        '`/credit/payroll_income/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification. If the user is eligible for digital verification, that information will be associated with the user token, and in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing `employer` data will increase the chance of receiving a useful result.\n\nWhen testing in Sandbox, you can control the results by providing special test values in the `employer` and `access_tokens` fields. `employer_good` and `employer_bad` will result in `HIGH` and `LOW` confidence values, respectively. `employer_multi` will result in a `HIGH` confidence with multiple payroll options. Likewise, `access_good` and `access_bad` will result in `HIGH` and `LOW` confidence values, respectively. Any other value for `employer` and `access_tokens` in Sandbox will result in `UNKNOWN` confidence.',
      externalDocs: { url: '/api/products/income/#creditpayroll_incomeprecheck' },
      operationId: 'creditPayrollIncomePrecheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { confidence: 'HIGH', request_id: 'lMjeOeu9X1VUh1F' } },
              },
              schema: resolver(toStandardSchemaV1(CreditPayrollIncomePrecheckResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Check income verification eligibility and optimize conversion',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomePrecheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/refresh',
    describeRoute({
      description:
        '`/credit/payroll_income/refresh` refreshes a given digital payroll income verification.',
      externalDocs: { url: '/api/products/income/#creditpayroll_incomerefresh' },
      operationId: 'creditPayrollIncomeRefresh',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'nTkbCH41HYmpbm5',
                    verification_refresh_status: 'USER_PRESENCE_REQUIRED',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditPayrollIncomeRefreshResponseSchema)),
            },
          },
          description: 'success',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Refresh a digital payroll income verification',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditPayrollIncomeRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/create',
    describeRoute({
      description:
        "Plaid can share an Asset Report directly with a participating third party on your behalf. The shared Asset Report is the exact same Asset Report originally created in `/asset_report/create`.\n\nTo grant a third party access to an Asset Report, use the `/credit/relay/create` endpoint to create a `relay_token` and then pass that token to your third party. Each third party has its own `secondary_client_id`; for example, `ce5bd328dcd34123456`. You'll need to create a separate `relay_token` for each third party that needs access to the report on your behalf.",
      externalDocs: { url: '/api/products/assets/#creditrelaycreate' },
      operationId: 'creditRelayCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    relay_token: 'credit-relay-production-3TAU2CWVYBDVRHUCAAAI27ULU4',
                    request_id: 'Iam3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditRelayCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a relay token to share an Asset Report with a partner client (beta)',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditRelayCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/get',
    describeRoute({
      description:
        '`/credit/relay/get` allows third parties to receive a report that was shared with them, using a `relay_token` that was created by the report owner.',
      externalDocs: { url: '/api/products/assets/#creditrelayget' },
      operationId: 'creditRelayGet',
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
      summary: 'Retrieve the reports associated with a relay token that was shared with you (beta)',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditRelayGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/refresh',
    describeRoute({
      description:
        'The `/credit/relay/refresh` endpoint allows third parties to refresh a report that was relayed to them, using a `relay_token` that was created by the report owner. A new report will be created with the original report parameters, but with the most recent data available based on the `days_requested` value of the original report.',
      externalDocs: { url: '/api/products/assets/#creditrelayrefresh' },
      operationId: 'creditRelayRefresh',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    asset_report_id: 'bf3a0490-344c-4620-a219-2693162e4b1d',
                    relay_token: 'credit-relay-sandbox-8218d5f8-6d6d-403d-92f5-13a9afaa4398',
                    request_id: 'NBZaq',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditRelayRefreshResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Refresh a report of a relay token (beta)',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditRelayRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/remove',
    describeRoute({
      description:
        'The `/credit/relay/remove` endpoint allows you to invalidate a `relay_token`. The third party holding the token will no longer be able to access or refresh the reports which the `relay_token` gives access to. The original report, associated Items, and other relay tokens that provide access to the same report are not affected and will remain accessible after removing the given `relay_token`.',
      externalDocs: { url: '/api/products/assets/#creditrelayremove' },
      operationId: 'creditRelayRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { removed: true, request_id: 'm8MDnv9okwxFNBV' } },
              },
              schema: resolver(toStandardSchemaV1(CreditRelayRemoveResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Remove relay token (beta)',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditRelayRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/sessions/get',
    describeRoute({
      description:
        'This endpoint can be used for your end users after they complete the Link flow. This endpoint returns a list of Link sessions that your user completed, where each session includes the results from the Link flow.\n\nThese results include details about the Item that was created and some product related metadata (showing, for example, whether the user finished the bank income verification step).',
      externalDocs: { url: '/api/products/income/#creditsessionsget' },
      operationId: 'creditSessionsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'Aim3b',
                    sessions: [
                      {
                        link_session_id: '356dbb28-7f98-44d1-8e6d-0cec580f3171',
                        results: {
                          bank_income_results: [
                            {
                              institution_id: 'ins_56',
                              item_id: 'M5eVJqLnv3tbzdngLDp9FL5OlDNxlNhlE55op',
                              status: 'APPROVED',
                            },
                          ],
                          item_add_results: [
                            {
                              institution_id: 'ins_56',
                              item_id: 'M5eVJqLnv3tbzdngLDp9FL5OlDNxlNhlE55op',
                              public_token: 'public-sandbox-5c224a01-8314-4491-a06f-39e193d5cddc',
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
                              institution_id: 'ins_92',
                              num_paystubs_retrieved: 2,
                              num_w2s_retrieved: 1,
                            },
                          ],
                        },
                        session_start_time: '2022-09-26T23:40:30.946225Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditSessionsGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Link sessions for your user',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditSessionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
