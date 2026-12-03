import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
  IdentityMatchListRequestSchema,
  IdentityMatchListResponseSchema,
  IdentityRefreshRequestSchema,
  IdentityRefreshResponseSchema,
  PlaidErrorSchema,
  IdentityDocumentsUploadsGetRequestSchema,
  IdentityDocumentsUploadsGetResponseSchema,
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

export const identityHandler = new Hono()
  .post(
    '/identity/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve identity data',
      externalDocs: { url: '/api/products/identity/#identityget' },
      operationId: 'identityGet',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['identity:read'] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdentityGetResponseSchema)),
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
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        apy: 0.1,
                        balances: {
                          available: 200,
                          current: 210,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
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
                              { data: '2025550123', primary: false, type: 'home' },
                              { data: '1112224444', primary: false, type: 'work' },
                              { data: '1112225555', primary: false, type: 'mobile' },
                            ],
                          },
                        ],
                        subtype: 'savings',
                        type: 'depository',
                      },
                    ],
                    item: {
                      available_products: ['balance', 'investments'],
                      billed_products: [
                        'assets',
                        'auth',
                        'identity',
                        'liabilities',
                        'transactions',
                      ],
                      products: ['assets', 'auth', 'identity', 'liabilities', 'transactions'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_56',
                      institution_name: 'Chase',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                      auth_method: 'INSTANT_AUTH',
                    },
                    request_id: '3nARps6TOYtbACO',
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
        'The `/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses. Only name data is guaranteed to be returned; other fields will be empty arrays if not provided by the institution.\n\nNote: In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29).',
    }),
    validator('json', toStandardSchemaV1(IdentityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/documents/uploads/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Returns uploaded document identity',
      externalDocs: { url: '/api/products/identity/#identitydocumentsuploadsget' },
      operationId: 'identityDocumentsUploadsGet',
      description:
        'Use `/identity/documents/uploads/get` to retrieve identity details when using [Identity Document Upload](https://plaid.com/docs/identity/identity-document-upload/).',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdentityDocumentsUploadsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'ZXEbW7Rkr9iv1qj8abebU1KDMlkexgSgrLAod',
                        apy: null,
                        balances: {
                          available: null,
                          current: null,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        documents: [
                          {
                            document_id: '9f838fef-b0a5-4ef4-bf73-8e5248d43ad7',
                            metadata: {
                              document_type: 'BANK_STATEMENT',
                              is_account_number_match: true,
                              last_updated: '2024-09-25T23:57:12Z',
                              page_count: 1,
                              uploaded_at: '2024-09-25T23:57:12Z',
                            },
                            risk_insights: {
                              risk_signals: [
                                {
                                  has_fraud_risk: true,
                                  page_number: 0,
                                  signal_description:
                                    'Creation date and modification date do not match',
                                  type: 'METADATA_DATES_OUTSIDE_WINDOW',
                                },
                                {
                                  has_fraud_risk: true,
                                  page_number: 0,
                                  signal_description: 'Adobe Acrobat',
                                  type: 'SOFTWARE_BLACKLIST',
                                },
                              ],
                              risk_summary: { risk_score: 100 },
                            },
                          },
                        ],
                        mask: '0000',
                        name: 'Checking ...0000',
                        official_name: null,
                        owners: [
                          {
                            addresses: [
                              {
                                data: {
                                  city: 'OAKLAND',
                                  country: 'US',
                                  postal_code: '94103',
                                  region: 'CA',
                                  street: '1234 GRAND AVE',
                                },
                                primary: true,
                              },
                            ],
                            document_id: '9f838fef-b0a5-4ef4-bf73-8e5248d43ad7',
                            emails: [],
                            names: ['JANE DOE'],
                            phone_numbers: [],
                          },
                        ],
                        subtype: 'checking',
                        type: 'depository',
                        verification_status: 'manually_verified',
                      },
                    ],
                    item: {
                      available_products: [],
                      billed_products: ['auth'],
                      consent_expiration_time: null,
                      error: null,
                      item_id: 'QwpzDByRv8uvdpwKEW3WU4PkGEApajtp3o4NN',
                      products: ['auth'],
                      update_type: 'background',
                      webhook: 'https://www.example.com/webhook',
                    },
                    request_id: 'b5jvmskusjwX5Gs',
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
    validator('json', toStandardSchemaV1(IdentityDocumentsUploadsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/match',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve identity match score',
      externalDocs: { url: '/api/products/identity/#identitymatch' },
      operationId: 'identityMatch',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdentityMatchResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        apy: 0,
                        balances: {
                          available: null,
                          current: null,
                          iso_currency_code: null,
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        legal_name: {
                          score: 90,
                          is_nickname_match: true,
                          is_first_name_or_last_name_match: true,
                          is_business_name_detected: false,
                        },
                        phone_number: { score: 100 },
                        email_address: { score: 100 },
                        address: { score: 100, is_postal_code_match: true },
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        apy: 0.1,
                        balances: {
                          available: null,
                          current: null,
                          iso_currency_code: null,
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '1111',
                        name: 'Plaid Saving',
                        official_name: 'Plaid Silver Standard 0.1% Interest Saving',
                        legal_name: {
                          score: 30,
                          is_first_name_or_last_name_match: false,
                          is_nickname_match: null,
                          is_business_name_detected: null,
                        },
                        phone_number: { score: 100 },
                        email_address: { score: null },
                        address: { score: 100, is_postal_code_match: true },
                        subtype: 'savings',
                        type: 'depository',
                      },
                    ],
                    item: {
                      available_products: ['balance', 'investments'],
                      billed_products: [
                        'assets',
                        'auth',
                        'identity',
                        'liabilities',
                        'transactions',
                      ],
                      products: ['assets', 'auth', 'identity', 'liabilities', 'transactions'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_56',
                      institution_name: 'Chase',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                      auth_method: 'INSTANT_AUTH',
                    },
                    request_id: '3nARps6TOYtbACO',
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
        "The `/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nFields within the `balances` object will always be null when retrieved by `/identity/match`. Instead, use the free `/accounts/get` endpoint to request balance cached data, or `/accounts/balance/get` or `/signal/evaluate` for real-time data.",
    }),
    validator('json', toStandardSchemaV1(IdentityMatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/match/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'List Link Identity Match attempts',
      externalDocs: { url: '/api/products/identity/#identitymatchlist' },
      operationId: 'identityMatchList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdentityMatchListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    identity_match_attempts: [
                      {
                        attempt_id: '5f8a4f57c31b4f0012345678',
                        item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                        created_at: '2026-07-12T14:07:33Z',
                        link_session_id: '8c8d3f7e-5042-4b18-8c8a-5b12d7f8416c',
                        link_customization_name: 'identity_match_customization',
                        ruleset_revision: 4,
                        outcome: 'PASS',
                        outcome_account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        scores: [
                          {
                            account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                            legal_name: {
                              score: 90,
                              is_first_name_or_last_name_match: true,
                              is_nickname_match: false,
                              is_business_name_detected: false,
                            },
                            phone_number: { score: 100 },
                            email_address: { score: 100 },
                            address: { score: 80, is_postal_code_match: true },
                          },
                        ],
                      },
                    ],
                    next_cursor:
                      'eyJ2IjoxLCJjbGllbnRfaWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJzdGFydF90aW1lX25hbm9zIjoxNzgzODE0NDAwMDAwMDAwMDAwLCJlbmRfdGltZV9uYW5vcyI6MTc4MzkwNjkyMDAwMDAwMDAwMCwiY3JlYXRlZF9hdF9uYW5vcyI6MTc4Mzg2NTI1MzAwMDAwMDAwMCwic2Vzc2lvbl9pZCI6NDJ9',
                    has_more: true,
                    request_id: '45QSn2S6Kp9ZtYb',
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
        'Returns a chronological history of Link-originated Identity Match attempts for a client, ordered by creation time with the oldest attempt first.\n\nThis endpoint requires separate enablement in addition to access to Identity Match. To request endpoint access, contact your account manager or [submit a product access support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access).\n\nResults are retained for up to one year. Attempts marked as deleted are omitted.',
    }),
    validator('json', toStandardSchemaV1(IdentityMatchListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh identity data',
      externalDocs: { url: '/api/products/identity/#identityrefresh' },
      operationId: 'identityRefresh',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdentityRefreshResponseSchema)),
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
        '`/identity/refresh` is an optional endpoint for users of the Identity product. It initiates an on-demand extraction to fetch the most up to date Identity information from the Financial Institution. This on-demand extraction takes place in addition to the periodic extractions that automatically occur for any Identity-enabled Item. If changes to Identity are discovered after calling `/identity/refresh`, Plaid will fire a webhook [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/identity/#default_update).\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/identity/refresh` is offered as an add-on to Identity and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
    }),
    validator('json', toStandardSchemaV1(IdentityRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
