import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthGetRequestSchema,
  AuthGetResponseSchema,
  AuthVerifyRequestSchema,
  AuthVerifyResponseSchema,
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

export const authHandler = new Hono()
  .post(
    '/auth/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve auth data',
      externalDocs: { url: '/api/products/auth/#authget' },
      operationId: 'authGet',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['auth:read'] }],
      description:
        "The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking, savings, and cash management accounts, along with high-level account data and balances when available.\n\nVersioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).",
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        apy: 0,
                        balances: {
                          available: 100,
                          current: 110,
                          limit: null,
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        mask: '9606',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Checking',
                        subtype: 'checking',
                        type: 'depository',
                      },
                    ],
                    numbers: {
                      ach: [
                        {
                          account: '9900009606',
                          account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                          routing: '011401533',
                          wire_routing: '021000021',
                          is_tokenized_account_number: false,
                        },
                      ],
                      eft: [
                        {
                          account: '111122223333',
                          account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                          institution: '021',
                          branch: '01140',
                        },
                      ],
                      international: [
                        {
                          account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                          bic: 'NWBKGB21',
                          iban: 'GB29NWBK60161331926819',
                        },
                      ],
                      bacs: [
                        {
                          account: '31926819',
                          account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                          sort_code: '601613',
                        },
                      ],
                    },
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
                    request_id: 'm8MDnv9okwxFNBV',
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
          description: 'Default error',
        },
      },
    }),
    validator('json', toStandardSchemaV1(AuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/verify',
    describeRoute({
      tags: ['plaid'],
      summary: 'Verify auth data',
      externalDocs: { url: '/api/products/auth/#authverify' },
      operationId: 'authVerify',
      description:
        "The `/auth/verify` endpoint verifies bank account and routing numbers and (optionally) account owner names against Plaid's database via [Database Auth](https://plaid.com/docs/auth/coverage/database-auth/). It can be used to verify account numbers that were not collected via the Plaid Link flow.\n\nThis endpoint is currently in Early Availability; contact sales or your Plaid account manager to request access.",
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthVerifyResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'm8MDnv9okwxFNBV',
                    item_id: 'DWVAAPWq4RHGlEaNyGKRTAnPLaEmo8Cvq7na6',
                    verification_status: 'database_insights_pass',
                    verification_insights: {
                      name_match_score: 85,
                      network_status: { has_numbers_match: true, is_numbers_match_verified: true },
                      previous_returns: { has_previous_administrative_return: false },
                      account_number_format: 'valid',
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
          description: 'Default error',
        },
      },
    }),
    validator('json', toStandardSchemaV1(AuthVerifyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
