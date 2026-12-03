import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CounterpartySchema,
  CounterpartyErrorSchema,
  CreateCounterpartyRequestSchema,
  ErrorSchema,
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

export const counterpartyHandler = new Hono()
  .post(
    '/counterparty',
    describeRoute({
      summary: 'Create a counterparty',
      operationId: 'addCounterparty',
      description:
        "Create a new counterparty to transact with.\n\n### Revtags in Sandbox\n\nIn the Sandbox environment, you cannot add real people and businesses as Revolut counterparties.\nTo help you simulate adding counterparties using Revtag, we created some test accounts of profile type `personal` that you can use.\n\n<details id='test-accounts-for-sandbox'>\n  <summary> \n  <b>Test accounts for Sandbox</b>\n  </summary>\n\n  To add a counterparty via Revtag, use one of these pairs for the `name` and `revtag` fields respectively:\n  - `Test User 1` & `john1pvki`\n  - `Test User 2` & `john2pvki`\n  -    ...\n  - `Test User 9` & `john9pvki`\n\n</details>\n\n### Address field recommendations\n\nSome payment rails may have stricter requirements regarding the `address` field – for example, by also requiring the `region` field.  \nThis is why we recommend that you use **all** available address fields (including `street_line1`, `region` and `city`) when creating a counterparty.\n\nThis significantly reduces the risk of any disruption to payments made via the API.\n\n### Multiple counterparties with the same details\n\nYou cannot create multiple counterparties with the same Revtag.\nThis restriction does not apply to other details. \nFor example:\n- **Revtag**: If you've already added `johnsmith` as a Revolut counterparty, you can't add another counterparty with the `johnsmith` Revtag.\n  If you try to do so, you'll get an error.\n- **Other details**: If you've added John Smith as an individual UK counterparty using GBP with `sort_code=54-01-05` and `account_no=12345678`, you can still use the same details to create another counterparty.\n\n### Counterparty name\n\nWhen creating a counterparty, ensure that you use the correct field to define the counterparty's name.\n\n<table>\n  <thead>\n    <tr>\n      <th rowSpan=\"2\"> Counterparty type</th>\n      <th colSpan=\"2\">Name field to use when added with:</th>\n    </tr>\n    <tr>\n      <th>Revtag</th>\n      <th>Other details</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th>Individual</th>\n      <td><code>name</code> (string)</td>\n      <td><code>individual_name</code> (<b>object</b> with string subfields for first and last name)</td>\n    </tr>\n    <tr>\n      <th>Company</th>\n      <td><code>name</code> (string)</td>\n      <td><code>company_name</code> (string)</td>\n    </tr>\n  </tbody>\n</table>\n\n---\n\nFor more information, see the guides: [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      tags: ['Counterparties'],
      responses: {
        '200': {
          description: 'Added counterparty',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CounterpartySchema)),
              examples: {
                revolut_counterparty_individual: {
                  summary: 'Revolut individual counterparty',
                  value: {
                    id: '54ee57d7-1234-abcd-1234-0e1f79164d5e',
                    name: 'John Smith',
                    revtag: 'johnsmith',
                    profile_type: 'personal',
                    country: 'GB',
                    state: 'created',
                    created_at: '2023-07-26T09:34:41.790401Z',
                    updated_at: '2023-07-26T09:34:41.790401Z',
                  },
                },
                revolut_counterparty_business: {
                  summary: 'Revolut business counterparty',
                  value: {
                    id: '11cae5ef-ec24-401d-98a3-e5baa0041671',
                    name: 'John Smith Co.',
                    revtag: 'jsmithco1',
                    profile_type: 'business',
                    country: 'GB',
                    state: 'created',
                    created_at: '2025-09-16T09:34:41.790401Z',
                    updated_at: '2025-09-16T09:34:41.790401Z',
                  },
                },
                uk_individual: {
                  summary: 'UK individual counterparty',
                  value: {
                    id: '19dcf5a2-110f-43f7-9d5f-98aaf4b8f0d6',
                    name: 'John Smith',
                    profile_type: 'personal',
                    state: 'created',
                    created_at: '2023-03-13T09:34:41.790401Z',
                    updated_at: '2023-03-13T09:34:41.790401Z',
                    accounts: [
                      {
                        account_no: '12345678',
                        sort_code: '540105',
                        id: '6f45a49a-710c-4ef4-b42b-6c247c82af75',
                        name: 'John Doe',
                        bank_country: 'GB',
                        currency: 'GBP',
                        type: 'external',
                      },
                    ],
                  },
                },
                uk_business: {
                  summary: 'UK business counterparty',
                  value: {
                    id: 'b53fdd78-8d67-4f63-a103-eeeeef53cac8',
                    name: 'John Smith Co.',
                    profile_type: 'business',
                    state: 'created',
                    created_at: '2022-09-14T14:34:11.168340Z',
                    updated_at: '2022-09-14T14:34:11.168340Z',
                    accounts: [
                      {
                        account_no: '12345678',
                        sort_code: '540105',
                        id: '5c9e171c-7e23-4d6a-b768-aaaaaba535f3',
                        name: 'John Smith Co.',
                        bank_country: 'GB',
                        currency: 'GBP',
                        type: 'external',
                      },
                    ],
                  },
                },
                international_business_eurozone: {
                  summary: 'International business counterparty (eurozone with EUR)',
                  value: {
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
                      },
                    ],
                  },
                },
                international_business_ch_eur: {
                  summary: 'International business counterparty (outside eurozone, with EUR)',
                  value: {
                    id: 'b8ce3922-d518-4ae6-9426-e8cc117e5332',
                    name: 'Johann Meier Co.',
                    profile_type: 'business',
                    state: 'created',
                    created_at: '2026-01-30T12:43:20.273500Z',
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
                      },
                    ],
                  },
                },
                international_business_ch_chf: {
                  summary: 'International business counterparty (outside eurozone, non-EUR)',
                  value: {
                    id: '173e6a6b-d955-465f-8f31-7f6f7c03927c',
                    name: 'Edelweiss Handel GmbH',
                    profile_type: 'business',
                    state: 'created',
                    created_at: '2023-08-10T12:43:20.273500Z',
                    updated_at: '2023-08-10T12:43:20.273500Z',
                    accounts: [
                      {
                        iban: 'CH5604835012345678009',
                        bic: 'UBSWCHZH80A',
                        id: 'b3cc43e8-f141-459b-9bd5-3505cf9797f8',
                        name: 'Edelweiss Handel GmbH',
                        bank_country: 'CH',
                        currency: 'CHF',
                        type: 'external',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request\n\nReturned, for example, when the provided IBAN is invalid.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 3000, message: 'FR66995908786 is not a valid IBAN' },
            },
          },
        },
        '404': {
          description:
            "Not Found\n\nReturned, for example, when the counterparty that you're trying to add doesn't exist, or when the name that you provide for the Revtag counterparty doesn't match the actual name on the account.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 3006, message: 'Resource not found' },
            },
          },
        },
        '422': {
          description:
            "Unprocessable Content\n\nReturned, for example, when the Revolut counterparty that you're trying to add using Revtag already exists, or when the counterparty cannot be added.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CounterpartyErrorSchema)),
              examples: {
                counterparty_exists: {
                  summary: 'Counterparty already exists',
                  value: {
                    message: 'This counterparty already exists',
                    code: 3012,
                    params: { counterparty_id: '878029d4-5972-4424-ae8c-80fe5f59407b' },
                  },
                },
                counterparty_cannot_be_added: {
                  summary: 'Counterparty cannot be added',
                  value: { message: "Recipient can't be added", code: 2101 },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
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
    validator('json', toStandardSchemaV1(CreateCounterpartyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/counterparty/:counterparty_id',
    describeRoute({
      summary: 'Retrieve a counterparty',
      operationId: 'getCounterparty',
      description:
        'Get the information about a specific counterparty by ID.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'The information about a specific counterparty',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CounterpartySchema)),
              examples: {
                revolut_counterparty_individual: {
                  summary: 'Revolut individual counterparty',
                  value: {
                    id: '8e0e9886-0af1-4b0c-acf4-111180d2892b',
                    name: 'John Smith',
                    revtag: 'johnsmith',
                    profile_type: 'personal',
                    country: 'GB',
                    state: 'created',
                    created_at: '2022-09-14T14:41:39.312017Z',
                    updated_at: '2022-09-14T14:41:39.312017Z',
                  },
                },
                revolut_counterparty_business: {
                  summary: 'Revolut business counterparty',
                  value: {
                    id: '11cae5ef-ec24-401d-98a3-e5baa0041671',
                    name: 'John Smith Co.',
                    revtag: 'jsmithco1',
                    profile_type: 'business',
                    country: 'GB',
                    state: 'created',
                    created_at: '2025-09-16T09:34:41.790401Z',
                    updated_at: '2025-09-16T09:34:41.790401Z',
                  },
                },
                uk_counterparty: {
                  summary: 'UK counterparty',
                  value: {
                    id: 'b53fdd78-8d67-4f63-a103-eeeeef53cac8',
                    name: 'John Smith Co.',
                    profile_type: 'business',
                    state: 'created',
                    created_at: '2022-09-14T14:34:11.168340Z',
                    updated_at: '2022-09-14T14:34:11.168340Z',
                    accounts: [
                      {
                        account_no: '12345678',
                        sort_code: '540105',
                        id: '5c9e171c-7e23-4d6a-b768-aaaaaba535f3',
                        name: 'John Smith Co.',
                        bank_country: 'GB',
                        currency: 'GBP',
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
                },
                international_business_eurozone: {
                  summary: 'International business counterparty (eurozone with EUR)',
                  value: {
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
                },
                international_business_ch_eur: {
                  summary: 'International business counterparty (outside eurozone, with EUR)',
                  value: {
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
                },
                international_business_ch_chf: {
                  summary: 'International business counterparty (outside eurozone, non-EUR)',
                  value: {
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
                },
                card_counterparty: {
                  summary: 'Card counterparty',
                  value: {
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
                },
              },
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
      'param',
      toStandardSchemaV1(Type.Object({ counterparty_id: Type.String({ format: 'uuid' }) })),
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
    '/counterparty/:counterparty_id',
    describeRoute({
      summary: 'Delete a counterparty',
      operationId: 'deleteCounterparty',
      description:
        'Delete a counterparty with the given ID. When a counterparty is deleted, you cannot make any payments to the counterparty.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      responses: {
        '204': { description: 'The counterparty deleted' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['Counterparties'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ counterparty_id: Type.String({ format: 'uuid' }) })),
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
