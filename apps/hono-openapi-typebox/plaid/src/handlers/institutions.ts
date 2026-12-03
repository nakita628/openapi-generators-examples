import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstitutionsGetRequestSchema,
  InstitutionsGetResponseSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsSearchResponseSchema,
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetByIdResponseSchema,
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

export const institutionsHandler = new Hono()
  .post(
    '/institutions/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get details of all supported institutions',
      externalDocs: { url: '/api/institutions/#institutionsget' },
      operationId: 'institutionsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InstitutionsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    institutions: [
                      {
                        country_codes: ['US'],
                        institution_id: 'ins_1',
                        name: 'Bank of America',
                        products: [
                          'assets',
                          'auth',
                          'balance',
                          'transactions',
                          'identity',
                          'liabilities',
                        ],
                        routing_numbers: ['011000138', '011200365', '011400495'],
                        dtc_numbers: ['2236', '0955', '1367'],
                        oauth: false,
                        connection_availability: 'SUPPORTED',
                      },
                    ],
                    request_id: 'tbFyCEqkU774ZGG',
                    total: 11384,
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
        "Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.\n\nIf there is no overlap between an institution's enabled products and a client's enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.",
    }),
    validator('json', toStandardSchemaV1(InstitutionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/institutions/search',
    describeRoute({
      tags: ['plaid'],
      summary: 'Search institutions',
      externalDocs: { url: '/api/institutions/#institutionssearch' },
      operationId: 'institutionsSearch',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InstitutionsSearchResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    institutions: [
                      {
                        country_codes: ['US'],
                        institution_id: 'ins_109513',
                        name: 'Theoretical Bank',
                        oauth: true,
                        connection_availability: 'SUPPORTED',
                        products: [
                          'assets',
                          'auth',
                          'balance',
                          'cra_lend_score',
                          'cra_plaid_credit_score',
                          'identity',
                          'identity_match',
                          'income',
                          'pay_by_bank',
                          'processor_payments',
                          'recurring_transactions',
                          'transactions',
                          'transfer',
                        ],
                        routing_numbers: ['031101270', '103100194', '103112357'],
                      },
                    ],
                    request_id: 'QheuqaazREmq9xp',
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
        'Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query. Institutions that Plaid does not support for new connections are not included in search results, but can still be retrieved by ID with `/institutions/get_by_id`.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
    }),
    validator('json', toStandardSchemaV1(InstitutionsSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/institutions/get_by_id',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get details of an institution',
      externalDocs: { url: '/api/institutions/#institutionsget_by_id' },
      operationId: 'institutionsGetById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InstitutionsGetByIdResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    institution: {
                      country_codes: ['US'],
                      institution_id: 'ins_109512',
                      name: 'Houndstooth Bank',
                      products: ['auth', 'balance', 'identity', 'transactions'],
                      routing_numbers: ['011000138', '011200365', '011400495'],
                      dtc_numbers: ['2236', '0955', '1367'],
                      oauth: false,
                      connection_availability: 'SUPPORTED',
                      status: {
                        item_logins: {
                          status: 'HEALTHY',
                          last_status_change: '2019-02-15T15:53:00Z',
                          breakdown: { success: 0.9, error_plaid: 0.01, error_institution: 0.09 },
                        },
                        transactions_updates: {
                          status: 'HEALTHY',
                          last_status_change: '2019-02-12T08:22:00Z',
                          breakdown: {
                            success: 0.95,
                            error_plaid: 0.02,
                            error_institution: 0.03,
                            refresh_interval: 'NORMAL',
                          },
                        },
                        auth: {
                          status: 'HEALTHY',
                          last_status_change: '2019-02-15T15:53:00Z',
                          breakdown: { success: 0.91, error_plaid: 0.01, error_institution: 0.08 },
                        },
                        identity: {
                          status: 'DEGRADED',
                          last_status_change: '2019-02-15T15:50:00Z',
                          breakdown: { success: 0.42, error_plaid: 0.08, error_institution: 0.5 },
                        },
                        investments: {
                          status: 'HEALTHY',
                          last_status_change: '2019-02-15T15:53:00Z',
                          breakdown: { success: 0.89, error_plaid: 0.02, error_institution: 0.09 },
                        },
                        liabilities: {
                          status: 'HEALTHY',
                          last_status_change: '2019-02-15T15:53:00Z',
                          breakdown: { success: 0.89, error_plaid: 0.02, error_institution: 0.09 },
                        },
                        investments_updates: {
                          status: 'HEALTHY',
                          last_status_change: '2019-02-12T08:22:00Z',
                          breakdown: {
                            success: 0.95,
                            error_plaid: 0.02,
                            error_institution: 0.03,
                            refresh_interval: 'NORMAL',
                          },
                        },
                        liabilities_updates: {
                          status: 'HEALTHY',
                          last_status_change: '2019-02-12T08:22:00Z',
                          breakdown: {
                            success: 0.95,
                            error_plaid: 0.02,
                            error_institution: 0.03,
                            refresh_interval: 'NORMAL',
                          },
                        },
                      },
                      primary_color: '#004966',
                      url: 'https://plaid.com',
                      logo: null,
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
          description: 'Error response',
        },
      },
      description:
        'Returns a JSON response containing details on a specified financial institution.\n\nInstitutions that Plaid does not support for new connections are still returned by this endpoint, so that an `institution_id` stored on an existing Item can still be looked up. These institutions are not returned by `/institutions/get` or `/institutions/search`, and attempting to create a new Item for one of them returns an `INSTITUTION_NO_LONGER_SUPPORTED` error. Use `connection_availability` to tell the two cases apart.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
    }),
    validator('json', toStandardSchemaV1(InstitutionsGetByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
