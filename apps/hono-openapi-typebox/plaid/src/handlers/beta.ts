import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
  BetaWebhookEventsListRequestSchema,
  BetaWebhookEventsListResponseSchema,
  PlaidErrorSchema,
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  TransactionsUserInsightsGetRequestSchema,
  TransactionsUserInsightsGetResponseSchema,
  BetaCashAdvanceIncomeInsightsV1GetRequestSchema,
  BetaCashAdvanceIncomeInsightsV1GetResponseSchema,
  BetaEwaReportV1GetRequestSchema,
  BetaEwaReportV1GetResponseSchema,
  BetaIssuesV1GetRequestSchema,
  BetaIssuesV1GetResponseSchema,
  BetaIssuesV1ListRequestSchema,
  BetaIssuesV1ListResponseSchema,
  BetaIssuesV1MatchRequestSchema,
  BetaIssuesV1MatchResponseSchema,
  BetaIssuesV1SubscribeRequestSchema,
  BetaIssuesV1SubscribeResponseSchema,
  BetaIssuesV1UnsubscribeRequestSchema,
  BetaIssuesV1UnsubscribeResponseSchema,
  BetaPartnerCustomerV1CreateRequestSchema,
  BetaPartnerCustomerV1CreateResponseSchema,
  BetaPartnerCustomerV1GetRequestSchema,
  BetaPartnerCustomerV1GetResponseSchema,
  BetaPartnerCustomerV1UpdateRequestSchema,
  BetaPartnerCustomerV1UpdateResponseSchema,
  BetaPartnerCustomerV1EnableRequestSchema,
  BetaPartnerCustomerV1EnableResponseSchema,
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
    '/beta/webhook_events/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'List webhook events',
      externalDocs: { url: '/api/webhooks/webhook-events/#betawebhook_eventslist' },
      operationId: 'betaWebhookEventsList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaWebhookEventsListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    webhook_events: [
                      {
                        webhook_message_id: 'whmsg_4tQ9pNzL2vBxYK',
                        webhook_type: 'ITEM',
                        webhook_code: 'PENDING_EXPIRATION',
                        item_id: 'abc123',
                        sent_time: '2026-07-21T14:32:00Z',
                        payload: { webhook_type: 'ITEM', webhook_code: 'PENDING_EXPIRATION' },
                        destination_url: 'https://client.example.com/webhook',
                        delivery_status: 'DELIVERED',
                        last_http_status_code: 200,
                        attempt_count: 1,
                        last_attempt_time: '2026-07-21T14:32:01Z',
                      },
                    ],
                    has_more: true,
                    next_cursor:
                      'eyJzZW50X3RpbWUiOiIyMDI2LTA3LTIxVDE0OjMyOjAwWiIsIndlYmhvb2tfbWVzc2FnZV9pZCI6IndobXNnXzR0UTlwTnpMMnZCeFlLIn0',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
                'pending-last-page': {
                  value: {
                    webhook_events: [
                      {
                        webhook_message_id: 'whmsg_8kLm2QwR9nCvYD',
                        webhook_type: 'ITEM',
                        webhook_code: 'ERROR',
                        item_id: 'abc123',
                        sent_time: '2026-08-18T09:15:00Z',
                        payload: { webhook_type: 'ITEM', webhook_code: 'ERROR' },
                        destination_url: 'https://client.example.com/webhook',
                        delivery_status: 'PENDING',
                        last_http_status_code: null,
                        attempt_count: 0,
                        last_attempt_time: null,
                      },
                    ],
                    has_more: false,
                    next_cursor:
                      'eyJzZW50X3RpbWUiOiIyMDI2LTA4LTE4VDA5OjE1OjAwWiIsIndlYmhvb2tfbWVzc2FnZV9pZCI6IndobXNnXzhrTG0yUXdSOW5DdllEIiwic2Vlbl90aHJvdWdoX3RpbWUiOiIyMDI2LTA4LTE4VDA5OjE1OjAwWiJ9',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlaidErrorSchema)),
              examples: {
                cursor_expired: {
                  value: {
                    error_type: 'INVALID_INPUT',
                    error_code: 'WEBHOOK_EVENTS_CURSOR_EXPIRED',
                    error_message:
                      'cursor is older than the 7-day webhook events retention window and can no longer be resolved. Restart pagination with a start_time within the last 7 days. Events sent before that window are no longer retained.',
                    display_message: null,
                    status: 400,
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
                start_time_out_of_range: {
                  value: {
                    error_type: 'INVALID_INPUT',
                    error_code: 'WEBHOOK_EVENTS_START_TIME_OUT_OF_RANGE',
                    error_message:
                      'start_time is earlier than the 7-day webhook events retention window. Retry with a start_time within the last 7 days, or omit start_time to begin from the oldest retained event.',
                    display_message: null,
                    status: 400,
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
                invalid_field: {
                  value: {
                    error_type: 'INVALID_REQUEST',
                    error_code: 'INVALID_FIELD',
                    error_message: 'cursor must be a properly formatted string',
                    display_message: null,
                    status: 400,
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
      },
      description:
        "`/beta/webhook_events/list` returns the webhooks Plaid sent to your account in the last 7 days, including webhooks that weren't delivered. Use it to recover webhooks your endpoint missed. Events are returned oldest first.\n\n`TRANSACTIONS` webhooks are not included. To recover Transactions updates, use [`/transactions/sync`](https://plaid.com/docs/api/products/transactions/#transactionssync).\n\nTo page through events, omit `cursor` on your first request, then pass the previous response's `next_cursor` on each later request. Store `next_cursor` even when `has_more` is `false`, so your next poll returns only newer events.\n\nFilters are optional. An event matches a filter if it matches any of the filter's values, and must match every filter you provide.\n\nEvents older than 7 days are not retained. If your cursor or `start_time` is older than that, the request fails with `WEBHOOK_EVENTS_CURSOR_EXPIRED` or `WEBHOOK_EVENTS_START_TIME_OUT_OF_RANGE`.\n\nThis endpoint is in beta and may change in backwards-incompatible ways. Send feedback to building@plaid.com.",
    }),
    validator('json', toStandardSchemaV1(BetaWebhookEventsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/credit/v1/bank_employment/get',
    describeRoute({
      summary: 'Retrieve information from the bank accounts used for employment verification',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditBankEmploymentGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'LhQf0THi8SH1yJm',
                    bank_employment_reports: [
                      {
                        bank_employment_report_id: '0a7eaed6-5da7-4846-baaf-ad787306575e',
                        generated_time: '2023-01-23T22:47:53Z',
                        days_requested: 120,
                        items: [
                          {
                            item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                            last_updated_time: '2023-01-23T22:47:53Z',
                            institution_id: 'ins_0',
                            institution_name: 'Plaid Bank',
                            bank_employments: [
                              {
                                bank_employment_id: 'f17efbdd-caab-4278-8ece-963511cd3d51',
                                account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                                employer: { name: 'Plaid Inc.' },
                                latest_deposit_date: '2023-01-15',
                                earliest_deposit_date: '2022-01-15',
                              },
                            ],
                            bank_employment_accounts: [
                              {
                                account_id: 'GeooLPBGDEunl54q7N3ZcyD5aLPLEai1nkzM9',
                                mask: '8888',
                                name: 'Plaid Checking Account',
                                official_name: 'Plaid Checking Account',
                                type: 'depository',
                                subtype: 'checking',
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
                                      { data: '+1 111-555-3333', primary: false, type: 'home' },
                                      { data: '+1 111-555-4444', primary: false, type: 'work' },
                                      { data: '+1 111-555-5555', primary: false, type: 'mobile' },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                        warnings: [],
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
      externalDocs: { url: '/api/products/income/#creditbank_employmentget' },
      operationId: 'creditBankEmploymentGet',
      description:
        '`/beta/credit/v1/bank_employment/get` returns the employment report(s) derived from bank transaction data for a specified user.',
    }),
    validator('json', toStandardSchemaV1(CreditBankEmploymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create transaction category rule',
      operationId: 'transactionsRulesCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsRulesCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    rule: {
                      id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNo',
                      user_id: 'usr_9nSp2KuZ2x4JDw',
                      created_at: '2022-02-28T11:00:00Z',
                      updated_at: '2022-02-28T11:00:00Z',
                      pfc_primary_category: 'FOOD_AND_DRINK',
                      pfc_detailed_category: 'FOOD_AND_DRINK_FAST_FOOD',
                      rule_details: {
                        field: 'MERCHANT_NAME',
                        type: 'SUBSTRING_MATCH',
                        query: 'Burger Shack',
                      },
                    },
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        "The `/beta/transactions/rules/v1/create` endpoint creates transaction categorization rules.\n\nRules will be applied on the Item's transactions returned in `/transactions/get` response.\n\nThe product is currently in beta. To request access, contact transactions-feedback@plaid.com.",
    }),
    validator('json', toStandardSchemaV1(TransactionsRulesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'Return a list of rules created for the end user.',
      operationId: 'transactionsRulesList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsRulesListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    rules: [
                      {
                        id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNo',
                        user_id: 'usr_9nSp2KuZ2x4JDw',
                        created_at: '2022-02-28T11:00:00Z',
                        updated_at: '2022-02-28T11:00:00Z',
                        pfc_primary_category: 'FOOD_AND_DRINK',
                        pfc_detailed_category: 'FOOD_AND_DRINK_FAST_FOOD',
                        rule_details: {
                          field: 'MERCHANT_NAME',
                          type: 'SUBSTRING_MATCH',
                          query: 'Burger Shack',
                        },
                      },
                      {
                        id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBF',
                        user_id: 'usr_9nSp2KuZ2x4JDw',
                        created_at: '2022-02-27T14:50:00Z',
                        updated_at: '2022-02-27T14:50:00Z',
                        pfc_primary_category: 'TRANSFER_IN',
                        pfc_detailed_category: 'TRANSFER_IN_ACCOUNT_TRANSFER',
                        rule_details: {
                          field: 'TRANSACTION_ID',
                          type: 'EXACT_MATCH',
                          query: 'kgygNvAVPzSX9KkddNdWHaVGRVex1MHm3k9no',
                        },
                      },
                    ],
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        'The `/beta/transactions/rules/v1/list` returns a list of transaction rules created for the end user specified by `client_user_id`.',
    }),
    validator('json', toStandardSchemaV1(TransactionsRulesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove transaction rule',
      operationId: 'transactionsRulesRemove',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsRulesRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: '4zlKapIkTm8p5KM' } } },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        'The `/beta/transactions/rules/v1/remove` endpoint is used to remove a transaction rule.',
    }),
    validator('json', toStandardSchemaV1(TransactionsRulesRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/user_insights/v1/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Obtain user insights based on transactions sent through /transactions/enrich',
      externalDocs: { url: '/api/products/enrich/#userinsightsget' },
      operationId: 'transactionsUserInsightsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsUserInsightsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    user_data_overview: {
                      transaction_count: 21,
                      oldest_transaction_date: '2023-01-01',
                      newest_transaction_date: '2023-01-31',
                      days_available: 31,
                      total_outflows: 1245.11,
                      total_inflows: 2300.12,
                    },
                    counterparty_insights: {
                      financial_institution_insights: [
                        {
                          name: 'Chase',
                          entity_id: 'o2Ry34bq605MvmEed3yjqjkYWwqRQYpnkjd0O',
                          website: 'chase.com',
                          detected_accounts: [
                            {
                              account_type: 'depository',
                              account_subtype: null,
                              transaction_count: 1,
                              oldest_transaction_date: '2022-01-24',
                              newest_transaction_date: '2023-01-05',
                              newest_transaction_amount: 500,
                              total_outflows: 503,
                              total_inflows: 0,
                            },
                          ],
                        },
                      ],
                      merchant_insights: [
                        {
                          name: 'Costco',
                          entity_id: 'pBowAoZJMM9DKR37jvNmzM4yWBBXyMzV2rM3A',
                          website: 'costco.com',
                          personal_finance_category_primary: 'GENERAL_MERCHANDISE',
                          personal_finance_category_detailed: 'GENERAL_MERCHANDISE_SUPERSTORES',
                          transaction_count: 2,
                          total_outflows: 953.46,
                          total_inflows: 24.99,
                        },
                        {
                          name: 'PG&E',
                          entity_id: '6gEJJBrw8daLroaYgBAkpa65v9jVby69vejY0',
                          website: 'pge.com',
                          personal_finance_category_primary: 'RENT_AND_UTILITIES',
                          personal_finance_category_detailed:
                            'RENT_AND_UTILITIES_GAS_AND_ELECTRICITY',
                          transaction_count: 1,
                          total_outflows: 123.01,
                          total_inflows: 0,
                        },
                      ],
                    },
                    category_insights: {
                      primary_category_insights: [
                        {
                          name: 'GENERAL_MERCHANDISE',
                          transaction_count: 7,
                          total_outflows: 1025.23,
                          total_inflows: 24.99,
                          top_counterparties: ['Costco'],
                        },
                        {
                          name: 'RENT_AND_UTILITIES',
                          transaction_count: 1,
                          total_outflows: 123.01,
                          total_inflows: 0,
                          top_counterparties: ['PG&E'],
                        },
                      ],
                      detailed_category_insights: [
                        {
                          name: 'GENERAL_MERCHANDISE_SUPERSTORES',
                          transaction_count: 3,
                          total_outflows: 997.11,
                          total_inflows: 24.99,
                          top_counterparties: ['Costco'],
                        },
                      ],
                    },
                    recurring_transactions: {
                      inflow_streams: [
                        {
                          stream_id: 'yhnUVSIfe7SfeU0bcz8PDQr5ZUxUXebUvbKC0',
                          description: 'Payroll * Plaid',
                          merchant_name: 'Plaid',
                          oldest_transaction_date: '2020-02-04',
                          newest_transaction_date: '2023-08-02',
                          average_days_apart: 7,
                          frequency: 'WEEKLY',
                          transaction_count: 5,
                          transaction_ids: [
                            'nkeaNrDGrhdo6c4qZWDA8ekuIPuJ4Avg5nKfw',
                            'EfC5ekksdy30KuNzad2tQupW8WIPwvjXGbGHL',
                            'ozfvj3FFgp6frbXKJGitsDzck5eWQH7zOJBYd',
                            'QvdDE8AqVWo3bkBZ7WvCd7LskxVix8Q74iMoK',
                            'uQozFPfMzibBouS9h9tz4CsyvFll17jKLdPAF',
                          ],
                          average_amount: {
                            amount: 1000.91,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          last_amount: {
                            amount: 1000,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          is_active: true,
                          status: 'MATURE',
                          personal_finance_category_primary: 'INCOME',
                          personal_finance_category_detailed: 'INCOME_WAGES',
                        },
                      ],
                      outflow_streams: [
                        {
                          stream_id: 'no86Eox18VHMvaOVL7gPUM9ap3aR1LsAVZ5nd',
                          description: 'ConEd Bill Payment',
                          merchant_name: 'ConEd',
                          oldest_transaction_date: '2022-02-04',
                          newest_transaction_date: '2022-05-02',
                          average_days_apart: 29,
                          frequency: 'MONTHLY',
                          transaction_count: 4,
                          transaction_ids: [
                            'yhnUVvtcGGcCKU0bcz8PDQr5ZUxUXebUvbKC0',
                            'HPDnUVgI5Pa0YQSl0rxwYRwVXeLyJXTWDAvpR',
                            'jEPoSfF8xzMClE9Ohj1he91QnvYoSdwg7IT8L',
                            'CmdQTNgems8BT1B7ibkoUXVPyAeehT3Tmzk0l',
                          ],
                          average_amount: {
                            amount: 85,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          last_amount: {
                            amount: 100,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          is_active: true,
                          status: 'MATURE',
                          personal_finance_category_primary: 'RENT_AND_UTILITIES',
                          personal_finance_category_detailed:
                            'RENT_AND_UTILITIES_GAS_AND_ELECTRICITY',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        'The `/beta/transactions/user_insights/v1/get` gets user insights for clients who have enriched data with `/transactions/enrich`.\n\nThe product is currently in beta.',
    }),
    validator('json', toStandardSchemaV1(TransactionsUserInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/ewa_report/v1/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get EWA Score Report',
      externalDocs: { url: '/api/products/beta/#betaewareportv1get' },
      operationId: 'betaEwaReportV1Get',
      description:
        'The `/beta/ewa_report/v1/get` endpoint provides an Earned Wage Access (EWA) score that quantifies the delinquency risk associated with a given item. The score is derived from a combination of cashflow patterns and network-based behavioral features.\n\nThe response returns a list of EWA scores, where each score corresponds to a potential advance amount range. These scores estimate the likelihood of repayment for advances within that range.\n\nScore range: 1-99\n\nInterpretation: Higher scores indicate a greater likelihood of repayment.\n\nThis endpoint enables clients to assess repayment risk and make data-driven decisions when determining eligibility or limits for earned wage advances.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaEwaReportV1GetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: '4zlKapIkTm8p5KM',
                    ewa_report_id: 'bbfc5174-5433-4648-8d93-9fec6a0c0966',
                    generation_time: '2025-10-29T03:32:11Z',
                    ewa_scores: [
                      { lowest_amount: 0, highest_amount: 25, score: 75 },
                      { lowest_amount: 25, highest_amount: 50, score: 72 },
                      { lowest_amount: 50, highest_amount: 100, score: 68 },
                      { lowest_amount: 100, highest_amount: 200, score: 65 },
                      { lowest_amount: 200, highest_amount: 300, score: 60 },
                      { lowest_amount: 300, highest_amount: 400, score: 55 },
                      { lowest_amount: 400, highest_amount: 500, score: 50 },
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
    }),
    validator('json', toStandardSchemaV1(BetaEwaReportV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/cash_advance/income_insights/v1/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get Cash Advance income insights',
      externalDocs: { url: '/api/products/beta/#betacashadvanceincomeinsightsv1get' },
      operationId: 'betaCashAdvanceIncomeInsightsV1Get',
      description:
        "The `/beta/cash_advance/income_insights/v1/get` endpoint returns a user's top income streams across all of the user's active Items, ranked by historical net monthly income and capped at three, along with the next payment date and amount of the highest-ranked stream.\n\nOnly USD income streams are returned. If some, but not all, of the user's Items could not be evaluated, the response is based on the remaining Items.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BetaCashAdvanceIncomeInsightsV1GetResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'kL9mNpQrS2tUvWx',
                    next_payment_date: '2026-09-22',
                    next_payment_amount: 1450.37,
                    iso_currency_code: 'USD',
                    income_streams: [
                      {
                        provider_name: 'The Salvation Army Arc',
                        category: { primary: 'EARNED_INCOME' },
                        pay_frequency: 'BIWEEKLY',
                        iso_currency_code: 'USD',
                      },
                      {
                        provider_name: 'Social Security Administration',
                        category: { primary: 'BENEFITS' },
                        pay_frequency: 'MONTHLY',
                        iso_currency_code: 'USD',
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
    }),
    validator('json', toStandardSchemaV1(BetaCashAdvanceIncomeInsightsV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get an issue',
      externalDocs: { url: '/api/products/beta/#betaissuesv1get' },
      operationId: 'betaIssuesV1Get',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['issues:read'] }],
      description: 'Retrieve the latest public details for a specific institution issue.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaIssuesV1GetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    issue_id: 'KI-12345',
                    issue_type: 'ERROR',
                    severity: 'HIGH',
                    institution_id: 'ins_109508',
                    institution_name: 'First Platypus Bank',
                    behaviors: ['NEW_CONNECTIONS_CANNOT_BE_ESTABLISHED'],
                    issue_error_type: 'INSTITUTION_ERROR',
                    issue_error_code: 'INSTITUTION_NOT_RESPONDING',
                    description: 'New connections are temporarily unavailable.',
                    attribution: 'DATA_PARTNER',
                    status: 'IN_PROGRESS',
                    user_guidance: null,
                    estimated_resolution_time: '2026-07-30T00:00:00Z',
                    start_time: null,
                    end_time: null,
                    impact: { affected_new_item_count: 12, affected_existing_item_count: 0 },
                    affected_products: ['transactions'],
                    resolution_log: [],
                    request_id: 'm8MDnv9okwxFNBV',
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
    validator('json', toStandardSchemaV1(BetaIssuesV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'List institution issues',
      externalDocs: { url: '/api/products/beta/#betaissuesv1list' },
      operationId: 'betaIssuesV1List',
      description: 'Retrieve high-severity issues for an institution.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaIssuesV1ListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    issues: [
                      {
                        issue_id: 'KI-12345',
                        issue_type: 'ERROR',
                        severity: 'HIGH',
                        institution_id: 'ins_109508',
                        institution_name: 'First Platypus Bank',
                        behaviors: ['NEW_CONNECTIONS_CANNOT_BE_ESTABLISHED'],
                        issue_error_type: 'INSTITUTION_ERROR',
                        issue_error_code: 'INSTITUTION_NOT_RESPONDING',
                        description: 'New connections are temporarily unavailable.',
                        attribution: 'DATA_PARTNER',
                        status: 'IN_PROGRESS',
                        user_guidance: null,
                        estimated_resolution_time: '2026-07-30T00:00:00Z',
                        start_time: null,
                        end_time: null,
                        impact: { affected_new_item_count: 12, affected_existing_item_count: 0 },
                        affected_products: ['transactions'],
                        resolution_log: [],
                      },
                    ],
                    request_id: 'm8MDnv9okwxFNBV',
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
    validator('json', toStandardSchemaV1(BetaIssuesV1ListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/match',
    describeRoute({
      tags: ['plaid'],
      summary: 'Match an Item to issues',
      externalDocs: { url: '/api/products/beta/#betaissuesv1match' },
      operationId: 'betaIssuesV1Match',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['issues:read'] }],
      description: 'Match a Plaid identifier to institution issues that affect it.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaIssuesV1MatchResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item_id: 'L5RRPmxBvPfrPGEGAD1DuNEl1NqpnduPklge9',
                    issues: [
                      {
                        issue_id: 'KI-12345',
                        issue_type: 'ERROR',
                        severity: 'HIGH',
                        institution_id: 'ins_109508',
                        institution_name: 'First Platypus Bank',
                        behaviors: ['NEW_CONNECTIONS_CANNOT_BE_ESTABLISHED'],
                        issue_error_type: 'INSTITUTION_ERROR',
                        issue_error_code: 'INSTITUTION_NOT_RESPONDING',
                        description: 'New connections are temporarily unavailable.',
                        attribution: 'DATA_PARTNER',
                        status: 'IN_PROGRESS',
                        user_guidance: null,
                        estimated_resolution_time: '2026-07-30T00:00:00Z',
                        start_time: null,
                        end_time: null,
                        impact: { affected_new_item_count: 12, affected_existing_item_count: 0 },
                        affected_products: ['transactions'],
                        resolution_log: [],
                      },
                    ],
                    request_id: 'm8MDnv9okwxFNBV',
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
    validator('json', toStandardSchemaV1(BetaIssuesV1MatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/subscribe',
    describeRoute({
      tags: ['plaid'],
      summary: 'Subscribe to an issue',
      externalDocs: { url: '/api/products/beta/#betaissuesv1subscribe' },
      operationId: 'betaIssuesV1Subscribe',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['issues:write'] }],
      description:
        'Subscribe a webhook URL to resolution notifications for an institution issue. A client has a single subscription per issue, so subscribing again for the same issue overwrites the previously registered webhook URL.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaIssuesV1SubscribeResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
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
    validator('json', toStandardSchemaV1(BetaIssuesV1SubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/unsubscribe',
    describeRoute({
      tags: ['plaid'],
      summary: 'Unsubscribe from an issue',
      externalDocs: { url: '/api/products/beta/#betaissuesv1unsubscribe' },
      operationId: 'betaIssuesV1Unsubscribe',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['issues:write'] }],
      description:
        "Remove the client's subscription to resolution notifications for an institution issue. This removes the client's single subscription for that issue, identified by the issue alone.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaIssuesV1UnsubscribeResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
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
    validator('json', toStandardSchemaV1(BetaIssuesV1UnsubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Creates a new end customer for a Plaid reseller.',
      externalDocs: { url: '/api/partner/#partnercustomercreate' },
      description:
        'The `/beta/partner/customer/v1/create` endpoint creates a new end customer record. You can provide as much information as you have available. If any required information is missing for the products you intend to use, it will be listed in the `requirements_due` field of the response.',
      operationId: 'betaPartnerCustomerV1Create',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaPartnerCustomerV1CreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    end_customer: {
                      client_id: '7f57eb3d2a9j6480121fx361',
                      company_name: 'Plaid',
                      status: 'MORE_INFORMATION_NEEDED',
                      product_statuses: { cra_base_report: 'MORE_INFORMATION_NEEDED' },
                      requirements_due: [
                        'is_diligence_attested',
                        'bank_addendum_acceptance',
                        'questionnaires.cra',
                      ],
                      secrets: {
                        sandbox: 'b60b5201d006ca5a7081d27c824d77',
                        production: '79g03eoofwl8240v776r2h667442119',
                      },
                    },
                    request_id: '4zlKapIkTm8p5KM',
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
    validator('json', toStandardSchemaV1(BetaPartnerCustomerV1CreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/get',
    describeRoute({
      tags: ['plaid'],
      summary: "Retrieves the details of a Plaid reseller's end customer.",
      externalDocs: { url: '/api/partner/#partnercustomerget' },
      description:
        'The `/beta/partner/customer/v1/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
      operationId: 'betaPartnerCustomerV1Get',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaPartnerCustomerV1GetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    end_customer: {
                      client_id: '634758733ebb4f00134b85ea',
                      company_name: 'Plaid',
                      status: 'MORE_INFORMATION_NEEDED',
                      product_statuses: { cra_base_report: 'MORE_INFORMATION_NEEDED' },
                      requirements_due: [
                        'is_diligence_attested',
                        'bank_addendum_acceptance',
                        'questionnaires.cra',
                      ],
                    },
                    request_id: '4zlKapIkTm8p5KM',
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
    validator('json', toStandardSchemaV1(BetaPartnerCustomerV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/update',
    describeRoute({
      tags: ['plaid'],
      summary: 'Updates an existing end customer.',
      externalDocs: { url: '/api/partner/#partnercustomercreate' },
      description:
        'The `/beta/partner/customer/v1/update` endpoint updates an existing end customer record.',
      operationId: 'betaPartnerCustomerV1Update',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaPartnerCustomerV1UpdateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    end_customer: {
                      client_id: '634758733ebb4f00134b85ea',
                      company_name: 'Plaid',
                      status: 'PENDING_ENABLEMENT',
                      product_statuses: { cra_base_report: 'PENDING_ENABLEMENT' },
                    },
                    request_id: '4zlKapIkTm8p5KM',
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
    validator('json', toStandardSchemaV1(BetaPartnerCustomerV1UpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/enable',
    describeRoute({
      tags: ['plaid'],
      summary: "Enables a Plaid reseller's end customer in the Production environment.",
      externalDocs: { url: '/api/partner/#partnercustomerenable' },
      description:
        'The `/beta/partner/customer/v1/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.',
      operationId: 'betaPartnerCustomerV1Enable',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaPartnerCustomerV1EnableResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    end_customer_client_id: '634758733ebb4f00134b85ea',
                    status: 'ACTIVE',
                    product_statuses: { auth: 'ACTIVE', cra_base_report: 'PENDING_ENABLEMENT' },
                    production_secret: '79g03eoofwl8240v776r2h667442119',
                    request_id: '4zlKapIkTm8p5KM',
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
    validator('json', toStandardSchemaV1(BetaPartnerCustomerV1EnableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
