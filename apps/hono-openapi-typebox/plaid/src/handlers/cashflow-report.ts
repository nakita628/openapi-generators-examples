import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CashflowReportRefreshRequestSchema,
  CashflowReportRefreshResponseSchema,
  CashflowReportGetRequestSchema,
  CashflowReportGetResponseSchema,
  CashflowReportTransactionsGetRequestSchema,
  CashflowReportTransactionsGetResponseSchema,
  CashflowReportInsightsGetRequestSchema,
  CashflowReportInsightsGetResponseSchema,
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

export const cashflowReportHandler = new Hono()
  .post(
    '/cashflow_report/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh transaction data in `cashflow_report`',
      externalDocs: { url: '/api/products/transactions/#cashflowReportRefresh' },
      operationId: 'cashflowReportRefresh',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CashflowReportRefreshResponseSchema)),
              examples: { 'example-1': { value: { request_id: '1vwmF5TBQwiqfwP' } } },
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
        '`/cashflow_report/refresh` is an endpoint that initiates an on-demand extraction to fetch the newest transactions for an Item (given an `item_id`). The Item must already have Cashflow Report added as a product in order to call `/cashflow_report/refresh`.\n\nAfter calling `/cashflow_report/refresh`, Plaid will fire a webhook `CASHFLOW_REPORT_READY` alerting clients that new transactions data can then be ingested via `/cashflow_report/get` or the webhook will contain an error code informing there was an error in refreshing transactions data.\n\nNote that the `/cashflow_report/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but up to 30 seconds or more). If you encounter errors, you may find it necessary to adjust your timeout period for requests.',
    }),
    validator('json', toStandardSchemaV1(CashflowReportRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Gets transaction data in `cashflow_report`',
      externalDocs: { url: '/api/products/transactions/#cashflowReportGet' },
      operationId: 'cashflowReportGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CashflowReportGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        apy: 0,
                        balances: {
                          available: 110.94,
                          current: 110.94,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        subtype: 'checking',
                        type: 'depository',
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
                              { data: '2025550123', primary: false, type: 'home' },
                              { data: '3125550123', primary: false, type: 'work' },
                              { data: '4155550123', primary: false, type: 'mobile' },
                            ],
                          },
                        ],
                      },
                    ],
                    transactions: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 28.34,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'DoorDash',
                            type: 'marketplace',
                            logo_url: 'https://plaid-counterparty-logos.plaid.com/doordash_1.png',
                            website: 'doordash.com',
                            entity_id: 'YNRJg5o2djJLv52nBA1Yn1KpL858egYVo4dpm',
                            confidence_level: 'HIGH',
                          },
                          {
                            name: 'Burger King',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                            website: 'burgerking.com',
                            entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-28',
                        datetime: '2023-09-28T15:10:09Z',
                        authorized_date: '2023-09-27',
                        authorized_datetime: '2023-09-27T08:01:58Z',
                        location: {
                          address: null,
                          city: null,
                          region: null,
                          postal_code: null,
                          country: null,
                          lat: null,
                          lon: null,
                          store_number: null,
                        },
                        name: 'Dd Doordash Burgerkin',
                        merchant_name: 'Burger King',
                        merchant_entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                        merchant_category_code: '5814',
                        logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                        website: 'burgerking.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'online',
                        pending: true,
                        pending_transaction_id: null,
                        personal_finance_category: {
                          primary: 'FOOD_AND_DRINK',
                          detailed: 'FOOD_AND_DRINK_FAST_FOOD',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_FOOD_AND_DRINK.png',
                        transaction_id: 'yhnUVvtcGGcCKU0bcz8PDQr5ZUxUXebUvbKC0',
                        transaction_code: null,
                        transaction_type: 'digital',
                      },
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 72.1,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'Walmart',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                            website: 'walmart.com',
                            entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-24',
                        datetime: '2023-09-24T11:01:01Z',
                        authorized_date: '2023-09-22',
                        authorized_datetime: '2023-09-22T10:34:50Z',
                        location: {
                          address: '13425 Community Rd',
                          city: 'Poway',
                          region: 'CA',
                          postal_code: '92064',
                          country: 'US',
                          lat: 32.959068,
                          lon: -117.037666,
                          store_number: '1700',
                        },
                        name: 'PURCHASE WM SUPERCENTER #1700',
                        merchant_name: 'Walmart',
                        merchant_entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                        merchant_category_code: '5411',
                        logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                        website: 'walmart.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'in store',
                        pending: false,
                        pending_transaction_id: 'no86Eox18VHMvaOVL7gPUM9ap3aR1LsAVZ5nc',
                        personal_finance_category: {
                          primary: 'GENERAL_MERCHANDISE',
                          detailed: 'GENERAL_MERCHANDISE_SUPERSTORES',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_GENERAL_MERCHANDISE.png',
                        transaction_id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNoSrzqDje',
                        transaction_code: null,
                        transaction_type: 'place',
                      },
                    ],
                    total_transactions: 2,
                    item: {
                      available_products: ['balance', 'identity', 'investments'],
                      billed_products: ['assets', 'auth', 'liabilities', 'transactions'],
                      products: ['assets', 'auth', 'liabilities', 'transactions'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_56',
                      institution_name: 'Chase',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                      auth_method: 'INSTANT_AUTH',
                    },
                    next_cursor: 'eu4rIDi328130dKJEoqieej',
                    has_more: true,
                    request_id: '45QSn',
                    last_successful_update_time: '2025-07-02T00:00:00Z',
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
        "The `/cashflow_report/get` endpoint retrieves transactions data associated with an Item. Transactions data is standardized across financial institutions.\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/cashflow_report/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions.\nNote that data isn't likely to be immediately available to `/cashflow_report/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.",
    }),
    validator('json', toStandardSchemaV1(CashflowReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/transactions/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Gets transaction data in `cashflow_report`',
      externalDocs: { url: '/api/products/transactions/#cashflowReportTransactionsGet' },
      operationId: 'cashflowReportTransactionsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CashflowReportTransactionsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        apy: 0,
                        balances: {
                          available: 110.94,
                          current: 110.94,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        subtype: 'checking',
                        type: 'depository',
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
                              { data: '2025550123', primary: false, type: 'home' },
                              { data: '1112224444', primary: false, type: 'work' },
                              { data: '1112225555', primary: false, type: 'mobile' },
                            ],
                          },
                        ],
                      },
                    ],
                    transactions: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 28.34,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'DoorDash',
                            type: 'marketplace',
                            logo_url: 'https://plaid-counterparty-logos.plaid.com/doordash_1.png',
                            website: 'doordash.com',
                            entity_id: 'YNRJg5o2djJLv52nBA1Yn1KpL858egYVo4dpm',
                            confidence_level: 'HIGH',
                          },
                          {
                            name: 'Burger King',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                            website: 'burgerking.com',
                            entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-28',
                        datetime: '2023-09-28T15:10:09Z',
                        authorized_date: '2023-09-27',
                        authorized_datetime: '2023-09-27T08:01:58Z',
                        location: {
                          address: null,
                          city: null,
                          region: null,
                          postal_code: null,
                          country: null,
                          lat: null,
                          lon: null,
                          store_number: null,
                        },
                        name: 'Dd Doordash Burgerkin',
                        merchant_name: 'Burger King',
                        merchant_entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                        merchant_category_code: '5814',
                        logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                        website: 'burgerking.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'online',
                        pending: true,
                        pending_transaction_id: null,
                        personal_finance_category: {
                          primary: 'FOOD_AND_DRINK',
                          detailed: 'FOOD_AND_DRINK_FAST_FOOD',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_FOOD_AND_DRINK.png',
                        transaction_id: 'yhnUVvtcGGcCKU0bcz8PDQr5ZUxUXebUvbKC0',
                        transaction_code: null,
                        transaction_type: 'digital',
                      },
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 72.1,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'Walmart',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                            website: 'walmart.com',
                            entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-24',
                        datetime: '2023-09-24T11:01:01Z',
                        authorized_date: '2023-09-22',
                        authorized_datetime: '2023-09-22T10:34:50Z',
                        location: {
                          address: '13425 Community Rd',
                          city: 'Poway',
                          region: 'CA',
                          postal_code: '92064',
                          country: 'US',
                          lat: 32.959068,
                          lon: -117.037666,
                          store_number: '1700',
                        },
                        name: 'PURCHASE WM SUPERCENTER #1700',
                        merchant_name: 'Walmart',
                        merchant_entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                        merchant_category_code: '5411',
                        logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                        website: 'walmart.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'in store',
                        pending: false,
                        pending_transaction_id: 'no86Eox18VHMvaOVL7gPUM9ap3aR1LsAVZ5nc',
                        personal_finance_category: {
                          primary: 'GENERAL_MERCHANDISE',
                          detailed: 'GENERAL_MERCHANDISE_SUPERSTORES',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_GENERAL_MERCHANDISE.png',
                        transaction_id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNoSrzqDje',
                        transaction_code: null,
                        transaction_type: 'place',
                      },
                    ],
                    total_transactions: 2,
                    item: {
                      available_products: ['balance', 'identity', 'investments'],
                      billed_products: ['assets', 'auth', 'liabilities', 'transactions'],
                      products: ['assets', 'auth', 'liabilities', 'transactions'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_56',
                      institution_name: 'Chase',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                      auth_method: 'INSTANT_AUTH',
                    },
                    next_cursor: 'eu4rIDi328130dKJEoqieej',
                    has_more: true,
                    request_id: '45QSn',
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
        "The `/cashflow_report/transactions/get` endpoint retrieves transactions data associated with an Item. Transactions data is standardized across financial institutions.\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/cashflow_report/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions.\nNote that data isn't likely to be immediately available to `/cashflow_report/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.",
    }),
    validator('json', toStandardSchemaV1(CashflowReportTransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/insights/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Gets insights data in Cashflow Report',
      externalDocs: { url: '/api/products/transactions/#cashflowReportInsightsGet' },
      operationId: 'cashflowReportInsightsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CashflowReportInsightsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item: {
                      available_products: ['balance', 'identity', 'investments'],
                      billed_products: ['assets', 'auth', 'liabilities', 'transactions'],
                      products: ['assets', 'auth', 'liabilities', 'transactions'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_56',
                      institution_name: 'Chase',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                      auth_method: 'INSTANT_AUTH',
                    },
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        apy: 0,
                        balances: {
                          available: 110.94,
                          current: 110.94,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        subtype: 'checking',
                        type: 'depository',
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
                              { data: '2025550123', primary: false, type: 'home' },
                              { data: '1112224444', primary: false, type: 'work' },
                              { data: '1112225555', primary: false, type: 'mobile' },
                            ],
                          },
                        ],
                      },
                    ],
                    account_insights: {
                      historical_balances: [
                        {
                          amount: 48050,
                          date: '2023-06-04',
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        {
                          amount: 49050,
                          date: '2023-06-03',
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        {
                          amount: 37050,
                          date: '2023-06-02',
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        {
                          amount: 35050,
                          date: '2023-06-01',
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                      ],
                      monthly_summaries: [
                        {
                          start_date: '2023-06-01',
                          end_date: '2023-06-30',
                          starting_balance: null,
                          ending_balance: null,
                          average_daily_ending_balance: {
                            amount: 42300,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          average_daily_inflow_amount: {
                            amount: 3050,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          average_daily_outflow_amount: {
                            amount: 250,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          average_daily_net_cashflow_amount: {
                            amount: 2800,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          average_daily_inflow_transaction_count: 6,
                          average_daily_outflow_transaction_count: 2,
                          total_revenue: {
                            amount: 16200,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          total_loan_payment: {
                            amount: 1000,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          total_variable_expense: {
                            amount: 250,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          total_payroll: {
                            amount: 200,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                          },
                          nsf_transaction_count: 0,
                          overdraft_transaction_count: 1,
                          negative_ending_balance_day_count: 0,
                        },
                      ],
                    },
                    request_id: '45QSn',
                    last_generated_time: '2023-06-04T10:34:50Z',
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
        'The `/cashflow_report/insights/get` endpoint retrieves insights data associated with an Item. Insights are only calculated on credit and depository accounts.',
    }),
    validator('json', toStandardSchemaV1(CashflowReportInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
