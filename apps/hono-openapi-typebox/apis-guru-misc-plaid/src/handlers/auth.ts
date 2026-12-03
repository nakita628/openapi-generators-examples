import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthGetRequestSchema, AuthGetResponseSchema, PlaidErrorSchema } from '../components'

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

export const authHandler = new Hono().post(
  '/auth/get',
  describeRoute({
    description:
      "The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking and savings accounts, along with high-level account data and balances when available.\n\nNote: This request may take some time to complete if `auth` was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.\n\nVersioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).",
    externalDocs: { url: '/api/products/auth/#authget' },
    operationId: 'authGet',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'example-1': {
                value: {
                  accounts: [
                    {
                      account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                      balances: {
                        available: 100,
                        current: 110,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '9606',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Checking',
                      subtype: 'checking',
                      type: 'depository',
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
                  numbers: {
                    ach: [
                      {
                        account: '9900009606',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        routing: '011401533',
                        wire_routing: '021000021',
                      },
                    ],
                    bacs: [
                      {
                        account: '31926819',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        sort_code: '601613',
                      },
                    ],
                    eft: [
                      {
                        account: '111122223333',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        branch: '01140',
                        institution: '021',
                      },
                    ],
                    international: [
                      {
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        bic: 'NWBKGB21',
                        iban: 'GB29NWBK60161331926819',
                      },
                    ],
                  },
                  request_id: 'm8MDnv9okwxFNBV',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(AuthGetResponseSchema)),
          },
        },
        description: 'success',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
        description: 'Default error',
      },
    },
    summary: 'Retrieve auth data',
    tags: ['plaid'],
  }),
  validator('json', toStandardSchemaV1(AuthGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
