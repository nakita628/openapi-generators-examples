import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetByIdResponseSchema,
  InstitutionsGetRequestSchema,
  InstitutionsGetResponseSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsSearchResponseSchema,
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
      description:
        'Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.\n\nIf there is no overlap between an institution’s enabled products and a client’s enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.',
      externalDocs: { url: '/api/institutions/#institutionsget' },
      operationId: 'institutionsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    institutions: [
                      {
                        country_codes: ['US'],
                        institution_id: 'ins_1',
                        name: 'Bank of America',
                        oauth: false,
                        products: [
                          'assets',
                          'auth',
                          'balance',
                          'transactions',
                          'identity',
                          'liabilities',
                        ],
                        routing_numbers: ['011000138', '011200365', '011400495'],
                        status: {
                          auth: {
                            breakdown: {
                              error_institution: 0.08,
                              error_plaid: 0.01,
                              success: 0.91,
                            },
                            last_status_change: '2019-02-15T15:53:00Z',
                            status: 'HEALTHY',
                          },
                          identity: {
                            breakdown: { error_institution: 0.5, error_plaid: 0.08, success: 0.42 },
                            last_status_change: '2019-02-15T15:50:00Z',
                            status: 'DEGRADED',
                          },
                          investments: {
                            breakdown: {
                              error_institution: 0.09,
                              error_plaid: 0.02,
                              success: 0.89,
                            },
                            last_status_change: '2019-02-15T15:53:00Z',
                            liabilities: {
                              breakdown: {
                                error_institution: 0.09,
                                error_plaid: 0.02,
                                success: 0.89,
                              },
                              last_status_change: '2019-02-15T15:53:00Z',
                              status: 'HEALTHY',
                            },
                            status: 'HEALTHY',
                          },
                          investments_updates: {
                            breakdown: {
                              error_institution: 0.03,
                              error_plaid: 0.02,
                              refresh_interval: 'NORMAL',
                              success: 0.95,
                            },
                            last_status_change: '2019-02-12T08:22:00Z',
                            status: 'HEALTHY',
                          },
                          item_logins: {
                            breakdown: { error_institution: 0.09, error_plaid: 0.01, success: 0.9 },
                            last_status_change: '2019-02-15T15:53:00Z',
                            status: 'HEALTHY',
                          },
                          liabilities_updates: {
                            breakdown: {
                              error_institution: 0.03,
                              error_plaid: 0.02,
                              refresh_interval: 'NORMAL',
                              success: 0.95,
                            },
                            last_status_change: '2019-02-12T08:22:00Z',
                            status: 'HEALTHY',
                          },
                          transactions_updates: {
                            breakdown: {
                              error_institution: 0.03,
                              error_plaid: 0.02,
                              refresh_interval: 'NORMAL',
                              success: 0.95,
                            },
                            last_status_change: '2019-02-12T08:22:00Z',
                            status: 'HEALTHY',
                          },
                        },
                      },
                    ],
                    request_id: 'tbFyCEqkU774ZGG',
                    total: 11384,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(InstitutionsGetResponseSchema)),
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
      summary: 'Get details of all supported institutions',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(InstitutionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/institutions/get_by_id',
    describeRoute({
      description:
        'Returns a JSON response containing details on a specified financial institution currently supported by Plaid.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
      externalDocs: { url: '/api/institutions/#institutionsget_by_id' },
      operationId: 'institutionsGetById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    institution: {
                      country_codes: ['US'],
                      institution_id: 'ins_109512',
                      logo: null,
                      name: 'Houndstooth Bank',
                      oauth: false,
                      primary_color: '#004966',
                      products: ['auth', 'balance', 'identity', 'transactions'],
                      routing_numbers: ['011000138', '011200365', '011400495'],
                      status: {
                        auth: {
                          breakdown: { error_institution: 0.08, error_plaid: 0.01, success: 0.91 },
                          last_status_change: '2019-02-15T15:53:00Z',
                          status: 'HEALTHY',
                        },
                        identity: {
                          breakdown: { error_institution: 0.5, error_plaid: 0.08, success: 0.42 },
                          last_status_change: '2019-02-15T15:50:00Z',
                          status: 'DEGRADED',
                        },
                        investments: {
                          breakdown: { error_institution: 0.09, error_plaid: 0.02, success: 0.89 },
                          last_status_change: '2019-02-15T15:53:00Z',
                          liabilities: {
                            breakdown: {
                              error_institution: 0.09,
                              error_plaid: 0.02,
                              success: 0.89,
                            },
                            last_status_change: '2019-02-15T15:53:00Z',
                            status: 'HEALTHY',
                          },
                          status: 'HEALTHY',
                        },
                        investments_updates: {
                          breakdown: {
                            error_institution: 0.03,
                            error_plaid: 0.02,
                            refresh_interval: 'NORMAL',
                            success: 0.95,
                          },
                          last_status_change: '2019-02-12T08:22:00Z',
                          status: 'HEALTHY',
                        },
                        item_logins: {
                          breakdown: { error_institution: 0.09, error_plaid: 0.01, success: 0.9 },
                          last_status_change: '2019-02-15T15:53:00Z',
                          status: 'HEALTHY',
                        },
                        liabilities_updates: {
                          breakdown: {
                            error_institution: 0.03,
                            error_plaid: 0.02,
                            refresh_interval: 'NORMAL',
                            success: 0.95,
                          },
                          last_status_change: '2019-02-12T08:22:00Z',
                          status: 'HEALTHY',
                        },
                        transactions_updates: {
                          breakdown: {
                            error_institution: 0.03,
                            error_plaid: 0.02,
                            refresh_interval: 'NORMAL',
                            success: 0.95,
                          },
                          last_status_change: '2019-02-12T08:22:00Z',
                          status: 'HEALTHY',
                        },
                      },
                      url: 'https://plaid.com',
                    },
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(InstitutionsGetByIdResponseSchema)),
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
      summary: 'Get details of an institution',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(InstitutionsGetByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/institutions/search',
    describeRoute({
      description:
        'Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
      externalDocs: { url: '/api/institutions/#institutionssearch' },
      operationId: 'institutionsSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    institutions: [
                      {
                        country_codes: ['US'],
                        institution_id: 'ins_118923',
                        name: 'Red Platypus Bank - Red Platypus Bank',
                        oauth: false,
                        products: ['assets', 'auth', 'balance', 'transactions', 'identity'],
                        routing_numbers: ['011000138', '011200365', '011400495'],
                        status: {
                          auth: {
                            breakdown: {
                              error_institution: 0.08,
                              error_plaid: 0.01,
                              success: 0.91,
                            },
                            last_status_change: '2019-02-15T15:53:00Z',
                            status: 'HEALTHY',
                          },
                          identity: {
                            breakdown: { error_institution: 0.5, error_plaid: 0.08, success: 0.42 },
                            last_status_change: '2019-02-15T15:50:00Z',
                            status: 'DEGRADED',
                          },
                          investments: {
                            breakdown: {
                              error_institution: 0.09,
                              error_plaid: 0.02,
                              success: 0.89,
                            },
                            last_status_change: '2019-02-15T15:53:00Z',
                            liabilities: {
                              breakdown: {
                                error_institution: 0.09,
                                error_plaid: 0.02,
                                success: 0.89,
                              },
                              last_status_change: '2019-02-15T15:53:00Z',
                              status: 'HEALTHY',
                            },
                            status: 'HEALTHY',
                          },
                          investments_updates: {
                            breakdown: {
                              error_institution: 0.03,
                              error_plaid: 0.02,
                              refresh_interval: 'NORMAL',
                              success: 0.95,
                            },
                            last_status_change: '2019-02-12T08:22:00Z',
                            status: 'HEALTHY',
                          },
                          item_logins: {
                            breakdown: { error_institution: 0.09, error_plaid: 0.01, success: 0.9 },
                            last_status_change: '2019-02-15T15:53:00Z',
                            status: 'HEALTHY',
                          },
                          liabilities_updates: {
                            breakdown: {
                              error_institution: 0.03,
                              error_plaid: 0.02,
                              refresh_interval: 'NORMAL',
                              success: 0.95,
                            },
                            last_status_change: '2019-02-12T08:22:00Z',
                            status: 'HEALTHY',
                          },
                          transactions_updates: {
                            breakdown: {
                              error_institution: 0.03,
                              error_plaid: 0.02,
                              refresh_interval: 'NORMAL',
                              success: 0.95,
                            },
                            last_status_change: '2019-02-12T08:22:00Z',
                            status: 'HEALTHY',
                          },
                        },
                      },
                    ],
                    request_id: 'Ggmk0enW4smO2Tp',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(InstitutionsSearchResponseSchema)),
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
      summary: 'Search institutions',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(InstitutionsSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
