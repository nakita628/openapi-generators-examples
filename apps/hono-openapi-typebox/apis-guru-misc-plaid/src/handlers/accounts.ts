import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountsBalanceGetRequestSchema,
  AccountsGetRequestSchema,
  AccountsGetResponseSchema,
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
    '/accounts/balance/get',
    describeRoute({
      description:
        "The `/accounts/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints may return a balance object, only `/accounts/balance/get` forces the available and current balance fields to be refreshed rather than cached. This endpoint can be used for existing Items that were added via any of Plaid’s other products. This endpoint can be used as long as Link has been initialized with any other product, `balance` itself is not a product that can be used to initialize Link. As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints; if you encounter errors, you may find it necessary to adjust your timeout period when making requests.",
      externalDocs: { url: '/api/products/balance/#accountsbalanceget' },
      operationId: 'accountsBalanceGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        balances: {
                          available: 100,
                          current: 110,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        persistent_account_id:
                          '8cfb8beb89b774ee43b090625f0d61d0814322b43bff984eaf60386e',
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: 'dVzbVMLjrxTnLjX4G66XUp5GLklm4oiZy88yK',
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
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_3',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                    },
                    request_id: 'qk5Bxes3gDfv4F2',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AccountsGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve real-time balance data',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AccountsBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/get',
    describeRoute({
      description:
        "The `/accounts/get` endpoint can be used to retrieve a list of accounts associated with any linked Item. Plaid will only return active bank accounts — that is, accounts that are not closed and are capable of carrying a balance.\nFor items that went through the updated account selection pane, this endpoint only returns accounts that were permissioned by the user when they initially created the Item. If a user creates a new account after the initial link, you can capture this event through the [`NEW_ACCOUNTS_AVAILABLE`](https://plaid.com/docs/api/items/#new_accounts_available) webhook and then use Link's [update mode](https://plaid.com/docs/link/update-mode/) to request that the user share this new account with you.\n\nThis endpoint retrieves cached information, rather than extracting fresh information from the institution. As a result, balances returned may not be up-to-date; for realtime balance information, use `/accounts/balance/get` instead. Note that some information is nullable.",
      externalDocs: { url: '/api/accounts/#accountsget' },
      operationId: 'accountsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'blgvvBlXw3cq5GMPwqB6s6q4dLKB9WcVqGDGo',
                        balances: {
                          available: 100,
                          current: 110,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        persistent_account_id:
                          '8cfb8beb89b774ee43b090625f0d61d0814322b43bff984eaf60386e',
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: '6PdjjRP6LmugpBy5NgQvUqpRXMWxzktg3rwrk',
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
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_117650',
                      item_id: 'DWVAAPWq4RHGlEaNyGKRTAnPLaEmo8Cvq7na6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                    },
                    request_id: 'bkVE1BHWMAZ9Rnr',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AccountsGetResponseSchema)),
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
      summary: 'Retrieve accounts',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(AccountsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
