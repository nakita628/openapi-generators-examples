import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateTaxRateRequestSchema,
  ErrorWithIdSchema,
  PageTokenSchema,
  TaxRateResponseSchema,
  UpdateTaxRateRequestSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  InternalServerErrorResponse,
  ServiceUnavailableResponse,
  ResourceCreatedResponseResponse,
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

export const taxRatesHandler = new Hono()
  .get(
    '/tax-rates',
    describeRoute({
      summary: 'Retrieve a list of tax rates',
      operationId: 'getTaxRates',
      description:
        "Get available tax rates based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 tax rates per request. \nThe default page size is 100.\n:::\n\nThe tax rates are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of tax rates returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'List of tax rates',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(PageTokenSchema),
                    tax_rates: Type.Array(TaxRateResponseSchema),
                  }),
                ),
              ),
              examples: {
                results_with_next_page: {
                  summary: 'Results exceed page size (when limit=5) & next page available',
                  value: {
                    next_page_token:
                      'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
                    tax_rates: [
                      {
                        id: 'f0e1d2c3-b4a5-4678-9012-3456789abcde',
                        name: 'Import Duty Surcharge',
                        created_at: '2026-03-19T07:15:00.000000Z',
                        updated_at: '2026-03-19T08:45:22.111444Z',
                        percentage: 12.75,
                      },
                      {
                        id: 'f09ad1ad3-a1c0-4c09-b8f8-24b439e72690',
                        name: '20% (VAT on Expenses)',
                        created_at: '2026-03-11T10:33:51.121090Z',
                        updated_at: '2026-03-11T10:33:51.121090Z',
                        percentage: 20,
                      },
                      {
                        id: 'a1b2c3d4-e5f6-4a5b-bc6d-7e8f9a0b1c2d',
                        name: 'Reduced Rate Food & Beverage',
                        created_at: '2026-02-01T08:00:00.000000Z',
                        updated_at: '2026-02-01T08:00:00.000000Z',
                        percentage: 5.5,
                      },
                      {
                        id: '5f4e3d2c-1b0a-4987-8765-43210fedcba9',
                        name: 'Standard Output Tax (High)',
                        created_at: '2026-01-15T10:20:30.123456Z',
                        updated_at: '2026-03-10T14:45:12.987654Z',
                        percentage: 20,
                      },
                      {
                        id: '98765432-abcd-ef01-2345-67890abcdef0',
                        name: 'Exempt Financial Services',
                        created_at: '2025-12-20T11:11:11.000Z',
                        updated_at: '2026-03-15T09:30:00.555222Z',
                        percentage: 0,
                      },
                    ],
                  },
                },
                results_single_page: {
                  summary: 'Results fit within page size, no more pages available',
                  value: {
                    tax_rates: [
                      {
                        id: '7e6d5c4b-3a2b-1c0d-9e8f-7a6b5c4d3e2f',
                        name: 'Luxury Goods Tax',
                        created_at: '2026-03-23T14:30:00.000000Z',
                        updated_at: '2026-03-23T14:30:00.000000Z',
                        percentage: 25,
                      },
                      {
                        id: '8a7b6c5d-4e3f-2g1h-0i9j-8k7l6m5n4o3p',
                        name: 'Environmental Levy',
                        created_at: '2026-03-22T09:15:22.000000Z',
                        updated_at: '2026-03-22T10:00:00.000000Z',
                        percentage: 3.5,
                      },
                      {
                        id: '1f2e3d4c-5b6a-7988-7766-554433221100',
                        name: 'Digital Services Tax',
                        created_at: '2026-03-21T11:45:00.000000Z',
                        updated_at: '2026-03-21T11:45:00.000000Z',
                        percentage: 7,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_type: {
                  summary: 'Incorrect query parameter type',
                  value: {
                    error_id: '29146977-8042-446f-b362-af224b14c830',
                    code: 2101,
                    message: "Query parameter 'limit' must be an integer",
                  },
                },
                param_value_too_low: {
                  summary: 'Query parameter value too low',
                  value: {
                    error_id: 'b5a51cd1-9d0f-4074-adae-675e2921d71c',
                    code: 2101,
                    message: "Query parameter 'limit' must be at least 1",
                  },
                },
                param_value_too_high: {
                  summary: 'Query parameter value too high',
                  value: {
                    error_id: 'fa12f45e-4633-4f78-8d40-42dadc380511',
                    code: 2101,
                    message: "Query parameter 'limit' must be at most 500",
                  },
                },
                multiple_values_not_allowed: {
                  summary: 'Multiple values provided for a single-value query parameter',
                  value: {
                    error_id: 'c4da2d3c-1cd8-4bbc-ac43-233575e471b7',
                    code: 2101,
                    message: "Query parameter 'limit' must have a single value",
                  },
                },
                param_cannot_be_empty: {
                  summary: 'Query parameter provided without a value',
                  value: {
                    error_id: 'fa12f45e-0ebf-4f7c-88e0-3673c665f135',
                    code: 2101,
                    message: "Query parameter 'limit' must not be empty",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Tax rates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(PageTokenSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tax-rates',
    describeRoute({
      summary: 'Create a new tax rate',
      operationId: 'createTaxRate',
      description:
        'Add a new tax rate to the list of tax rates that can be applied to your financial records, such as expenses.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '201': ResourceCreatedResponseResponse,
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                param_required: {
                  summary: 'Required parameter is missing',
                  value: {
                    error_id: 'fa12f45e-0ebf-4f7c-88e0-ebb7a1441a18',
                    code: 2101,
                    message: "'percentage' is required",
                  },
                },
                bad_param_type: {
                  summary: 'Incorrect parameter type',
                  value: {
                    error_id: '29146977-8042-446f-b362-675e2921d71c',
                    code: 2101,
                    message: "'percentage' must be a number",
                  },
                },
                param_value_too_low: {
                  summary: 'Parameter value too low',
                  value: {
                    error_id: 'b5a51cd1-9d0f-4074-adae-af224b14c830',
                    code: 2101,
                    message: "'percentage' must be at least 0",
                  },
                },
                param_value_too_high: {
                  summary: 'Parameter value too high',
                  value: {
                    error_id: '89ceb92e-4633-4f78-8d40-42dadc380511',
                    code: 2101,
                    message: "'percentage' must be at most 100",
                  },
                },
                invalid_json: {
                  summary: 'Invalid JSON',
                  value: {
                    error_id: 'df7b76b2-1313-42f0-8c0b-3673c665f135',
                    code: 2101,
                    message: 'Request body is not valid JSON',
                  },
                },
                param_value_too_short: {
                  summary: 'Parameter value too short',
                  value: {
                    error_id: '7acc6073-5290-45f8-8956-c79d487ef1e5',
                    code: 2101,
                    message: "'name' must be at least 1 character",
                  },
                },
                param_value_too_long: {
                  summary: 'Parameter value too long',
                  value: {
                    error_id: 'c4da2d3c-1cd8-4bbc-ac43-233575e471b7',
                    code: 2101,
                    message: "'name' must be at most 20 characters",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          description:
            'Conflict\n\nRequest conflicts with the current state of the resource.\nReturned, for example, when a tax rate with the provided name already exists.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '8c08b656-4e57-4768-ab6e-f281da25aa2b',
                code: 3505,
                message: 'Tax rate with name My Unique Rate already exists',
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - tax rate cannot be created due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and tax rates are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_modify_externally_managed_resource: {
                  summary: 'Tax rates are managed by integration, cannot be created manually',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Tax rates are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Tax rates'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateTaxRateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tax-rates/:tax_rate_id',
    describeRoute({
      summary: 'Retrieve tax rate details',
      operationId: 'getTaxRate',
      description:
        'Get the details of a specific tax rate based on the tax rate ID.\n\nThe details include the tax rate name and percentage, as well as when the tax rate was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'Tax rate details',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaxRateResponseSchema)),
              example: {
                id: '09ad1ad3-a1c0-4c09-b8f8-24b439e72690',
                name: '20% (VAT on Expenses)',
                created_at: '2026-03-11T10:33:51.121090Z',
                updated_at: '2026-03-11T10:33:51.121090Z',
                percentage: 20,
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_format: {
                  summary: 'Incorrect path parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the tax rate that you're trying to retrieve cannot be found.\nThis can happen, for example, when the tax rate has been deleted, or the provided tax rate ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'cbb15721-5f51-4588-a959-7494bb7ba827',
                code: 3006,
                message: 'Tax rate with id 8945879d-6854-4e10-88d6-ce92c5f010ac not found',
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Tax rates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tax_rate_id: Type.String({
            format: 'uuid',
            examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tax-rates/:tax_rate_id',
    describeRoute({
      summary: 'Delete a tax rate',
      operationId: 'deleteTaxRate',
      description:
        "Delete a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nOnce the tax rate is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply it to new financial records (e.g. expenses). \n- Existing records with this tax rate that have not been completed will be marked as invalid, and you'll need to update them to use a different tax rate.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '204': { description: 'Tax rate deleted' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_format: {
                  summary: 'Incorrect path parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the tax rate that you're trying to delete cannot be found.\nThis can happen, for example, when the tax rate doesn't exist, or the provided tax rate ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'ca73d8a4-a5cb-4f03-9a95-4d53aa1731b0',
                code: 3006,
                message: 'Tax rate with id be6c9d90-df25-458a-b559-be61896c94b8 not found',
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - tax rate cannot be deleted due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and tax rates are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_delete_externally_managed_resource: {
                  summary: 'Tax rate managed by integration, cannot be deleted',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Tax rates are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Tax rates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tax_rate_id: Type.String({
            format: 'uuid',
            examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tax-rates/:tax_rate_id',
    describeRoute({
      summary: 'Update tax rate settings',
      operationId: 'updateTaxRate',
      description:
        'Update settings for a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '204': { description: 'Tax rate updated' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                param_required: {
                  summary: 'Body is empty',
                  value: {
                    error_id: 'f1059c4b-4278-45d3-a17f-bd433ab33c15',
                    code: 2101,
                    message: 'Request body must not be empty',
                  },
                },
                bad_param_format: {
                  summary: 'Incorrect parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
                invalid_json: {
                  summary: 'Invalid JSON',
                  value: {
                    error_id: '36f3cec5-b4b9-431f-9c28-afd3899bc64f',
                    code: 2101,
                    message: 'Request body is not valid JSON',
                  },
                },
                param_value_too_short: {
                  summary: 'Parameter value too short',
                  value: {
                    error_id: '32fd0697-2f3f-4308-b25d-c9230f99c589',
                    code: 2101,
                    message: "'name' must be at least 1 character",
                  },
                },
                param_value_too_long: {
                  summary: 'Parameter value too long',
                  value: {
                    error_id: 'd8d919b5-d667-4058-9bb3-17b6f7bcd6c8',
                    code: 2101,
                    message: "'name' must be at most 20 characters",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the tax rate that you're trying to update cannot be found.\nThis can happen, for example, when the tax rate doesn't exist, or the provided tax rate ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'ca73d8a4-a5cb-4f03-9a95-4d53aa1731b0',
                code: 3006,
                message: 'Tax rate with id be6c9d90-df25-458a-b559-be61896c94b8 not found',
              },
            },
          },
        },
        '409': {
          description:
            'Conflict\n\nRequest conflicts with the current state of the resource.\nReturned, for example, when a tax rate with the provided name already exists.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '8c08b656-4e57-4768-ab6e-f281da25aa2b',
                code: 3505,
                message: 'Tax rate with name My Unique Rate already exists',
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - tax rate cannot be updated due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and tax rates are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_update_externally_managed_resource: {
                  summary: 'Tax rate managed by integration, cannot be updated',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Tax rates are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
                state_mismatch: {
                  summary: 'Tax rate is no longer available',
                  value: {
                    error_id: 'f1059c4b-4278-45d3-a17f-bd433ab33c15',
                    code: 3100,
                    message: 'Invalid request',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Tax rates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tax_rate_id: Type.String({
            format: 'uuid',
            examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateTaxRateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
