import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BankCountryCodeSchema,
  UpdateCounterpartyPaymentMethodRequestSchema,
  CounterpartiesSchema,
  CounterpartyCountriesResponseSchema,
  CounterpartyRequirementsResponseSchema,
  CurrencySchema,
  ErrorSchema,
  ErrorWithIdSchema,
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

export const counterpartiesHandler = new Hono()
  .get(
    '/counterparties',
    describeRoute({
      summary: 'Retrieve a list of counterparties',
      operationId: 'getCounterparties',
      description:
        'Get all the counterparties that you have created, or use the query parameters to filter the results. \n\nThe counterparties are sorted by the `created_at` date in reverse chronological order.\n\nThe returned counterparties are **paginated**. \nThe maximum number of counterparties returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last counterparty returned in the previous response.\n\nFor more information, see the guides: [Retrieve counterparties](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/retrieve-counterparties).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'List of your counterparties',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CounterpartiesSchema)),
              examples: {
                all_counterparties: {
                  summary: 'A list of your counterparties',
                  value: [
                    {
                      id: '239d6f1f-2222-4ae6-1111-5cc603341b4e',
                      name: 'Jane Doe Co.',
                      profile_type: 'business',
                      state: 'created',
                      created_at: '2022-09-14T14:47:12.273718Z',
                      updated_at: '2022-09-14T14:47:12.273718Z',
                      accounts: [
                        {
                          iban: 'GB66REVO00996995908786',
                          bic: 'REVOGB21',
                          id: 'b209281b-aakk-9911-8d83-ac72469cef8f',
                          name: 'Jane Doe Co.',
                          bank_country: 'GB',
                          currency: 'EUR',
                          type: 'external',
                          address: {
                            street_line1: 'Revolut LTD',
                            street_line2: '1 Canada Square',
                            region: 'Greater London',
                            city: 'London',
                            country: 'GB',
                            postcode: 'E14 5AB',
                          },
                        },
                      ],
                    },
                    {
                      id: '8e0e9886-0af1-4b0c-acf4-111180d2892b',
                      name: 'John Smith',
                      revtag: 'johnsmith',
                      profile_type: 'personal',
                      country: 'GB',
                      state: 'created',
                      created_at: '2022-09-14T14:41:39.312017Z',
                      updated_at: '2022-09-14T14:41:39.312017Z',
                    },
                    {
                      id: '11cae5ef-ec24-401d-98a3-e5baa0041671',
                      name: 'John Smith Co.',
                      revtag: 'jsmithco1',
                      profile_type: 'business',
                      country: 'GB',
                      state: 'created',
                      created_at: '2025-09-16T09:34:41.790401Z',
                      updated_at: '2025-09-16T09:34:41.790401Z',
                      accounts: [
                        {
                          id: 'ad3c3b03-611e-461e-99b2-572f4785e44b',
                          name: 'Main GBP',
                          currency: 'GBP',
                          type: 'revolut',
                        },
                        {
                          id: '67fe3eaa-c994-40c0-b3e0-7b6bfe0cedca',
                          name: 'Main EUR',
                          currency: 'EUR',
                          type: 'revolut',
                        },
                      ],
                    },
                    {
                      id: 'e7e36cce-2e9c-4e96-818e-1c2fed325852',
                      name: 'John Doe Co.',
                      profile_type: 'business',
                      state: 'created',
                      created_at: '2022-08-14T14:34:11.168340Z',
                      updated_at: '2022-08-14T14:34:11.168340Z',
                      accounts: [
                        {
                          account_no: '12345674',
                          sort_code: '540107',
                          id: 'e277b2bd-3a6d-423b-933d-3d425094bb13',
                          name: 'John Doe Co.',
                          bank_country: 'GB',
                          currency: 'GBP',
                          type: 'external',
                          address: {
                            street_line1: "7 King's Road",
                            region: 'Greater London',
                            city: 'London',
                            country: 'GB',
                            postcode: 'SW3 4PQ',
                          },
                        },
                      ],
                    },
                    {
                      id: '239d6f1f-2222-4ae6-1111-5cc603341b4e',
                      name: 'Bleu Blanc Conseil SARL',
                      profile_type: 'business',
                      state: 'created',
                      created_at: '2022-09-14T14:47:12.273718Z',
                      updated_at: '2022-09-14T14:47:12.273718Z',
                      accounts: [
                        {
                          iban: 'FR1420041010050500013M02606',
                          bic: 'PSSTFRPPLIL',
                          id: 'b209281b-aakk-9911-8d83-ac72469cef8f',
                          name: 'Bleu Blanc Conseil SARL',
                          bank_country: 'FR',
                          currency: 'EUR',
                          type: 'external',
                          address: {
                            street_line1: '12 Rue de la Paix',
                            city: 'Paris',
                            country: 'FR',
                            postcode: '75002',
                          },
                        },
                      ],
                    },
                    {
                      id: 'b8ce3922-d518-4ae6-9426-e8cc117e5332',
                      name: 'Johann Meier Co.',
                      profile_type: 'business',
                      state: 'created',
                      created_at: '2023-08-10T12:43:20.273500Z',
                      updated_at: '2026-01-30T12:43:20.273500Z',
                      accounts: [
                        {
                          iban: 'CH9300762011623852957',
                          bic: 'UBSWCHZH80A',
                          id: 'd95bc455-f495-4f18-95fa-32f99479318c',
                          name: 'Johann Meier Co.',
                          bank_country: 'CH',
                          currency: 'EUR',
                          type: 'external',
                          address: {
                            street_line1: 'Bahnhofstrasse 10',
                            city: 'Zurich',
                            country: 'CH',
                            postcode: '8001',
                          },
                        },
                      ],
                    },
                    {
                      id: '173e6a6b-d955-465f-8f31-7f6f7c03927c',
                      name: 'Edelweiss Handel GmbH',
                      profile_type: 'business',
                      state: 'created',
                      created_at: '2023-08-10T12:43:20.273500Z',
                      updated_at: '2026-01-32T10:54:03.350240Z',
                      accounts: [
                        {
                          iban: 'CH5604835012345678009',
                          bic: 'UBSWCHZH80A',
                          id: 'b3cc43e8-f141-459b-9bd5-3505cf9797f8',
                          name: 'Edelweiss Handel GmbH',
                          bank_country: 'CH',
                          currency: 'CHF',
                          type: 'external',
                          address: {
                            street_line1: 'Marktgasse 22',
                            city: 'Bern',
                            country: 'CH',
                            postcode: '3011',
                          },
                        },
                      ],
                    },
                    {
                      id: '1d9013c8-84bf-474c-b3d9-690f2ae2e65c',
                      name: 'Jane Doe',
                      state: 'created',
                      created_at: '2024-01-10T15:32:10.172300Z',
                      updated_at: '2024-01-10T15:32:10.172300Z',
                      cards: [
                        {
                          id: '0130f363-eeaf-4aa8-b77f-a6a629c603f5',
                          name: 'Jane Doe',
                          last_digits: 1234,
                          scheme: 'visa',
                          country: 'GB',
                          currency: 'GBP',
                        },
                        {
                          id: 'fa05f2e5-d253-4661-85cc-bcff98b136ac',
                          name: 'Jane Doe',
                          last_digits: 5678,
                          scheme: 'mastercard',
                          country: 'GB',
                          currency: 'GBP',
                        },
                      ],
                    },
                  ],
                },
                no_search_results: { summary: 'No matching search results', value: [] },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                bad_limit: {
                  summary: 'Bad limit',
                  value: { message: 'limit must be between 1 and 1000', code: 2101 },
                },
                bic_only_allowed_with_iban: {
                  summary: 'BIC can be used only in combination with IBAN',
                  value: {
                    message: 'bic param can be used only combined with iban param',
                    code: 2101,
                  },
                },
                sort_code_only_allowed_with_account_no: {
                  summary: 'Sort code can be used only in combination with account number',
                  value: {
                    message: 'sort_code param can be used only combined with account_no param',
                    code: 2101,
                  },
                },
                invalid_timestamp: {
                  summary: 'Invalid timestamp',
                  value: {
                    message: 'Parameter created_before must be a valid timestamp',
                    code: 2101,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Anauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { message: 'The request should be authorized.' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['Counterparties'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          account_no: Type.Optional(Type.String()),
          sort_code: Type.Optional(Type.String()),
          iban: Type.Optional(Type.String()),
          bic: Type.Optional(Type.String()),
          created_before: Type.Optional(
            Type.String({
              format: 'date-time',
              default: 'the date-time at which the request is made',
            }),
          ),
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
  .get(
    '/counterparties/countries',
    describeRoute({
      summary: 'Check supported countries and currencies',
      operationId: 'getCounterpartyCountries',
      description:
        'Retrieve all supported bank countries and their available currencies for counterparty creation.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nUse this endpoint to discover which country and currency combinations are supported before checking field requirements with the [Check counterparty field requirements endpoint](https://developer.revolut.com/docs/api/business#get-counterparty-requirements).\n\nFor more details, see the guide: **Check supported counterparty countries and currencies** section in [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-supported-counterparty-countries-and-currencies).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'The list of supported bank countries and their available currencies',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CounterpartyCountriesResponseSchema)),
              example: {
                countries: [
                  { country: 'GB', currencies: ['GBP'] },
                  { country: 'US', currencies: ['USD'] },
                  { country: 'DE', currencies: ['EUR'] },
                ],
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Counterparties'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/counterparties/fields',
    describeRoute({
      summary: 'Check counterparty field requirements',
      operationId: 'getCounterpartyRequirements',
      description:
        "Retrieve the list of conditionally required or applicable fields for creating a counterparty together with their constraints.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nWhen creating a counterparty via the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty), certain fields (such as `first_name`, `last_name`, `company_name`, `tax_id`, `route`, or `account_type`) become required depending on the counterparty's bank country, currency, and profile type.\nThis read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options.\n\nOnly the fields relevant to the specific context are returned.\nThe input parameters (`country`, `currency`, and `recipient_type`) are intentionally excluded from the response.\n\nFor more details, see the guide: **Check counterparty field requirements** section in [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-counterparty-field-requirements).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description:
            'The applicable and conditionally required fields for creating the counterparty',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CounterpartyRequirementsResponseSchema)),
              examples: {
                gb_counterparty: {
                  summary: 'GB personal counterparty',
                  value: {
                    fields: [
                      {
                        name: 'first_name',
                        required: true,
                        regex: {
                          pattern: "^[-'\\p{L} ]{1,40}$",
                          description: 'Letters, hyphens and apostrophes only, up to 40 characters',
                        },
                      },
                      {
                        name: 'last_name',
                        required: true,
                        regex: {
                          pattern: "^[-'\\p{L} ]{1,40}$",
                          description: 'Letters, hyphens and apostrophes only, up to 40 characters',
                        },
                      },
                      {
                        name: 'sort_code',
                        required: true,
                        regex: { pattern: '^\\d{6}$', description: '6-digit number' },
                      },
                      {
                        name: 'account_no',
                        required: true,
                        regex: { pattern: '^\\d{8}$', description: '8-digit number' },
                      },
                      { name: 'address', required: true },
                    ],
                  },
                },
                us_counterparty: {
                  summary: 'US business counterparty',
                  value: {
                    fields: [
                      {
                        name: 'company_name',
                        required: true,
                        regex: { pattern: '^.{1,140}$', description: 'Up to 140 characters' },
                      },
                      {
                        name: 'route',
                        required: true,
                        options: [{ value: 'ach', default: true }, { value: 'fedwire' }],
                      },
                      {
                        name: 'routing_number',
                        required: true,
                        regex: { pattern: '^\\d{9}$', description: '9-digit number' },
                      },
                      {
                        name: 'account_no',
                        required: true,
                        regex: { pattern: '^\\d{6,17}$', description: '6 to 17 digits' },
                      },
                      { name: 'address', required: true },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nFor example:\n- missing or invalid query parameters\n- unsupported recipient type for country/currency combination',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid request',
                  value: {
                    error_id: '40626b34-365b-43d0-b148-04dcbaeaf4df',
                    code: 2101,
                    message: 'Invalid request (missing or invalid query parameters)',
                  },
                },
                unsupported_recipient: {
                  summary: 'Unsupported recipient type',
                  value: {
                    error_id: '015c2e86-30a5-404b-aa25-b68c25d97e69',
                    code: 3081,
                    message: 'Recipient type is not supported for the given country and currency',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                not_found: {
                  summary: 'Resource not found',
                  value: {
                    error_id: 'a29241ce-1f37-4ffb-8249-d09faec81aed',
                    code: 3006,
                    message: 'Resource not found',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable entity\n\nFor example:\n- currency not supported for the given country',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                unsupported_currency: {
                  summary: 'Unsupported currency',
                  value: {
                    error_id: '2cd5330c-c4a9-45ce-88d3-8cbdaeba887c',
                    code: 4030,
                    message: 'Currency for country is not supported',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Counterparties'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          country: BankCountryCodeSchema,
          currency: CurrencySchema,
          recipient_type: Type.Union([Type.Literal('personal'), Type.Literal('business')]),
          route: Type.Optional(Type.String()),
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
    '/counterparties/:counterparty_id/payment-methods/:payment_method_id',
    describeRoute({
      summary: "Update a counterparty's payment method",
      operationId: 'updateCounterpartyPaymentMethod',
      description:
        "Update the **address** of a counterparty's payment method.\n\n:::tip [What is a payment method?]\nA payment method is an individual account or card linked to a counterparty. When you [retrieve a counterparty](https://developer.revolut.com/docs/api/business#get-counterparty), the response includes an `accounts` array and a `cards` array — each entry in these arrays is a payment method with its own `id`.\n:::\n\nAs only bank account payment methods have an address, you can use this endpoint to update the address of a counterparty's bank account.\n\nTo get the `payment_method_id` for the bank account, [retrieve the counterparty](https://developer.revolut.com/docs/api/business#get-counterparty) and use the `id` from the `accounts` array in the response.\n\nYou must provide the full address object — all required address fields must be present in the request.\nOmitted optional fields will retain their existing values.\n\nFor more information, see the guide: [Update a counterparty's payment method](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/update-counterparty-payment-method).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '204': { description: 'The address was updated' },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Counterparties'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          counterparty_id: Type.String({ format: 'uuid' }),
          payment_method_id: Type.String({ format: 'uuid' }),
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
    validator('json', toStandardSchemaV1(UpdateCounterpartyPaymentMethodRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
