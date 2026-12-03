import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  PlaidErrorSchema,
  TransactionsEnhanceGetRequestSchema,
  TransactionsEnhanceGetResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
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

export const betaHandler = new Hono()
  .post(
    '/beta/credit/v1/bank_employment/get',
    describeRoute({
      description:
        '`/credit/bank_employment/get` returns the employment report(s) derived from bank transaction data for a specified user.',
      externalDocs: { url: '/api/products/income/#creditbank_employmentget' },
      operationId: 'creditBankEmploymentGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    bank_employment_reports: [
                      {
                        bank_employment_report_id: '0a7eaed6-5da7-4846-baaf-ad787306575e',
                        days_requested: 90,
                        generated_time: '2023-01-23T22:47:53Z',
                        items: [
                          {
                            bank_employment_accounts: [
                              {
                                account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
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
                            bank_employments: [
                              {
                                account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                                bank_employment_id: 'f17efbdd-caab-4278-8ece-963511cd3d51',
                                earliest_deposit_date: '2022-01-15',
                                employer: { name: 'Plaid Inc.' },
                                latest_deposit_date: '2023-01-15',
                              },
                            ],
                            institution_id: 'ins_0',
                            institution_name: 'Plaid Bank',
                            item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                            last_updated_time: '2023-01-23T22:47:53Z',
                          },
                        ],
                        warnings: [],
                      },
                    ],
                    request_id: 'LhQf0THi8SH1yJm',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CreditBankEmploymentGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve information from the bank accounts used for employment verification',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(CreditBankEmploymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    describeRoute({
      description:
        "The `/transactions/rules/v1/create` endpoint creates transaction categorization rules.\n\nRules will be applied on the Item's transactions returned in `/transactions/get` response.\n\nThe product is currently in beta. To request access, contact transactions-feedback@plaid.com.",
      operationId: 'transactionsRulesCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: '4zlKapIkTm8p5KM',
                    rule: {
                      created_at: '2022-02-28T11:00:00Z',
                      id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNo',
                      item_id: 'wz666MBjYWTp2PDzzggYhM6oWWmBb',
                      personal_finance_category: 'FOOD_AND_DRINK_FAST_FOOD',
                      rule_details: {
                        field: 'NAME',
                        query: 'Burger Shack',
                        type: 'SUBSTRING_MATCH',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransactionsRulesCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create transaction category rule',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransactionsRulesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    describeRoute({
      description:
        'The `/transactions/rules/v1/list` returns a list of transaction rules created for the Item associated with the access token.',
      operationId: 'transactionsRulesList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: '4zlKapIkTm8p5KM',
                    rules: [
                      {
                        created_at: '2022-02-28T11:00:00Z',
                        id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNo',
                        item_id: 'wz666MBjYWTp2PDzzggYhM6oWWmBb',
                        personal_finance_category: 'FOOD_AND_DRINK_FAST_FOOD',
                        rule_details: {
                          field: 'NAME',
                          query: 'Burger Shack',
                          type: 'SUBSTRING_MATCH',
                        },
                      },
                      {
                        created_at: '2022-02-27T14:50:00Z',
                        id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBF',
                        item_id: 'wz666MBjYWTp2PDzzggYhM6oWWmBb',
                        personal_finance_category: 'TRANSFER_IN_ACCOUNT_TRANSFER',
                        rule_details: {
                          field: 'TRANSACTION_ID',
                          query: 'kgygNvAVPzSX9KkddNdWHaVGRVex1MHm3k9no',
                          type: 'EXACT_MATCH',
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransactionsRulesListResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Return a list of rules created for the Item associated with the access token.',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransactionsRulesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    describeRoute({
      description:
        'The `/transactions/rules/v1/remove` endpoint is used to remove a transaction rule.',
      operationId: 'transactionsRulesRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: '4zlKapIkTm8p5KM' } } },
              schema: resolver(toStandardSchemaV1(TransactionsRulesRemoveResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Remove transaction rule',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransactionsRulesRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/v1/enhance',
    describeRoute({
      description:
        'The `/beta/transactions/v1/enhance` endpoint enriches raw transaction data provided directly by clients.\n\nThe product is currently in beta.',
      operationId: 'transactionsEnhance',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    enhanced_transactions: [
                      {
                        amount: 2307.21,
                        description: 'Debit purchase Apple 1235',
                        enhancements: {
                          category: ['Shops', 'Computers and Electronics'],
                          category_id: '19013000',
                          check_number: null,
                          counterparties: [
                            {
                              logo_url: 'https://plaid-merchant-logos.plaid.com/apple_63.png',
                              name: 'Apple',
                              type: 'merchant',
                              website: 'apple.com',
                            },
                          ],
                          location: {
                            address: '300 Post St',
                            city: 'San Francisco',
                            country: 'US',
                            lat: 40.740352,
                            lon: -74.001761,
                            postal_code: '94108',
                            region: 'CA',
                            store_number: '1235',
                          },
                          logo_url: 'https://plaid-merchant-logos.plaid.com/apple_63.png',
                          merchant_name: 'Apple',
                          payment_channel: 'in store',
                          personal_finance_category: {
                            detailed: 'ELECTRONICS',
                            primary: 'GENERAL_MERCHANDISE',
                          },
                          personal_finance_category_icon_url:
                            'https://plaid-category-icons.plaid.com/PFC_GENERAL_MERCHANDISE.png',
                          website: 'apple.com',
                        },
                        id: '6135818adda16500147e7c1d',
                        iso_currency_code: 'USD',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TransactionsEnhanceGetResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'enhance locally-held transaction data',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(TransactionsEnhanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
