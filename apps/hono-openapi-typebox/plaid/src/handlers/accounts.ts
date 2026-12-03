import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountsGetRequestSchema,
  AccountsGetResponseSchema,
  AccountsBalanceGetRequestSchema,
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

export const accountsHandler = new Hono()
  .post(
    '/accounts/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve accounts',
      externalDocs: { url: '/api/accounts/#accountsget' },
      operationId: 'accountsGet',
      description:
        "The `/accounts/get` endpoint can be used to retrieve a list of accounts associated with any linked Item. Plaid will only return active bank accounts -- that is, accounts that are not closed and are capable of carrying a balance.\nTo return new accounts that were created after the user linked their Item, you can listen for the [`NEW_ACCOUNTS_AVAILABLE`](https://plaid.com/docs/api/items/#new_accounts_available) webhook and then use Link's [update mode](https://plaid.com/docs/link/update-mode/) to request that the user share this new account with you.\n\n`/accounts/get` is free to use and retrieves cached information, rather than extracting fresh information from the institution. The balance returned will reflect the balance at the time of the last successful Item update. If the Item is enabled for a regularly updating product, such as Transactions, Investments, or Liabilities, the balance will typically update about once a day, as long as the Item is healthy. If the Item is enabled only for products that do not frequently update, such as Auth or Identity, balance data may be much older.\n\nFor real-time balance information, use the paid endpoints `/accounts/balance/get` or `/signal/evaluate` instead.",
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'blgvvBlXw3cq5GMPwqB6s6q4dLKB9WcVqGDGo',
                        apy: 0,
                        balances: {
                          available: 100,
                          current: 110,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        holder_category: 'personal',
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: '6PdjjRP6LmugpBy5NgQvUqpRXMWxzktg3rwrk',
                        apy: null,
                        balances: {
                          available: null,
                          current: 23631.9805,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '6666',
                        name: 'Plaid 401k',
                        official_name: null,
                        subtype: '401k',
                        type: 'investment',
                      },
                      {
                        account_id: 'XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58',
                        apy: null,
                        balances: {
                          available: null,
                          current: 65262,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '7777',
                        name: 'Plaid Student Loan',
                        official_name: null,
                        subtype: 'student',
                        type: 'loan',
                      },
                    ],
                    item: {
                      available_products: [
                        'balance',
                        'identity',
                        'payment_initiation',
                        'transactions',
                      ],
                      billed_products: ['assets', 'auth'],
                      products: ['assets', 'auth'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_117650',
                      institution_name: 'Royal Bank of Plaid',
                      item_id: 'DWVAAPWq4RHGlEaNyGKRTAnPLaEmo8Cvq7na6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                      auth_method: 'INSTANT_AUTH',
                    },
                    request_id: 'bkVE1BHWMAZ9Rnr',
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
    validator('json', toStandardSchemaV1(AccountsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/balance/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve real-time balance data',
      externalDocs: { url: '/api/products/signal/#accountsbalanceget' },
      operationId: 'accountsBalanceGet',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['accounts:read'] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        apy: 0,
                        balances: {
                          available: 100,
                          current: 110,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        holder_category: 'personal',
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: 'dVzbVMLjrxTnLjX4G66XUp5GLklm4oiZy88yK',
                        apy: null,
                        balances: {
                          available: null,
                          current: 410,
                          iso_currency_code: 'USD',
                          limit: 2000,
                          unofficial_currency_code: null,
                        },
                        mask: '3333',
                        name: 'Plaid Credit Card',
                        official_name: 'Plaid Diamond 12.5% APR Interest Credit Card',
                        subtype: 'credit card',
                        type: 'credit',
                      },
                      {
                        account_id: 'Pp1Vpkl9w8sajvK6oEEKtr7vZxBnGpf7LxxLE',
                        apy: null,
                        balances: {
                          available: null,
                          current: 65262,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '7777',
                        name: 'Plaid Student Loan',
                        official_name: null,
                        subtype: 'student',
                        type: 'loan',
                      },
                    ],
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
                    request_id: 'qk5Bxes3gDfv4F2',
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
        "The `/accounts/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints, such as `/accounts/get`, return a balance object,  `/accounts/balance/get` forces the available and current balance fields to be refreshed rather than cached. This endpoint can be used for existing Items that were added via any of Plaid's other products. This endpoint can be used as long as Link has been initialized with any other product; `balance` itself is not a product that can be used to initialize Link. As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\nNote: If you are getting real-time balance for the purpose of assessing the return risk of a proposed ACH transaction, it is recommended to use `/signal/evaluate` instead of `/accounts/balance/get`. `/signal/evaluate` returns the same real-time balance information and also provides access to Signal Rules, which provides no-code transaction business logic configuration, backtesting and recommendations for tuning your transaction acceptance logic, and the ability to easily switch between Balance and Signal Transaction Scores as needed for ultra-low-latency, ML-powered risk assessments. For more details, see the [Balance documentation](https://plaid.com/docs/balance/#balance-integration-options).",
    }),
    validator('json', toStandardSchemaV1(AccountsBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
