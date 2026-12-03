import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountsSchema,
  AccountBankDetailsItemsSchema,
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

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      summary: 'Retrieve all accounts',
      operationId: 'getAccounts',
      description:
        'Get a list of all your accounts.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'List of business accounts',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountsSchema)),
              example: [
                {
                  id: 'b7ec67d3-5af1-42c8-bece-3d28nlmo894d',
                  name: 'International account',
                  balance: 3171.89,
                  currency: 'GBP',
                  state: 'active',
                  public: false,
                  created_at: '2022-08-05T14:29:22.215785Z',
                  updated_at: '2022-08-05T14:29:22.215785Z',
                  account_type: 'current',
                },
                {
                  id: 'bssc67d3-5afd-42c2-bece-3d28nlmo894d',
                  name: 'International account 2',
                  balance: 411561.89,
                  currency: 'EUR',
                  state: 'active',
                  public: true,
                  created_at: '2022-08-25T14:29:22.215785Z',
                  updated_at: '2022-08-30T14:29:22.215785Z',
                  account_type: 'current',
                },
              ],
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['Accounts'],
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
    '/accounts/:account_id',
    describeRoute({
      summary: 'Retrieve an account',
      operationId: 'getAccount',
      description:
        'Get the information about one of your accounts.\nSpecify the account by its ID.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Accounts'],
      responses: {
        '200': {
          description: 'The information about a specific account',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountSchema)),
              example: {
                id: 'b7ec67d3-5af1-42c8-bece-3d28nlmo894d',
                name: 'International account',
                balance: 3171.89,
                currency: 'GBP',
                state: 'active',
                public: false,
                created_at: '2022-08-05T14:29:22.215785Z',
                updated_at: '2022-08-05T14:29:22.215785Z',
                account_type: 'current',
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
      'param',
      toStandardSchemaV1(Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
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
    '/accounts/:account_id/bank-details',
    describeRoute({
      summary: "Retrieve account's full bank details",
      operationId: 'getAccountDetails',
      description:
        'Get all the bank details of one of your accounts.\nSpecify the account by its ID.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Accounts'],
      responses: {
        '200': {
          description: 'The bank details of a specific account',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountBankDetailsItemsSchema)),
              example: [
                {
                  iban: 'GB66REVO00996995908888',
                  bic: 'REVOGB21',
                  beneficiary: 'International account',
                  beneficiary_address: {
                    street_line1: 'Revolut LTD',
                    street_line2: '1 Canada Square',
                    city: 'London',
                    country: 'GB',
                    postcode: 'E14 5AB',
                  },
                  bank_country: 'GB',
                  pooled: false,
                  schemes: ['swift'],
                  estimated_time: { unit: 'days', min: 1, max: 3 },
                },
              ],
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
      'param',
      toStandardSchemaV1(Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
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
