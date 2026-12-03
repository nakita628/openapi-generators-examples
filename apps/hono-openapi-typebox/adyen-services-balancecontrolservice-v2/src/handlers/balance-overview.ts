import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CompanyBalancesSchema,
  DefaultErrorResponseEntitySchema,
  MerchantBalanceSchema,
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

export const balanceOverviewHandler = new Hono()
  .get(
    '/balanceOverview/companies/:companyAccountCode/balances',
    describeRoute({
      tags: ['Balances overview'],
      summary: 'View the available balances for all merchant accounts under your company.',
      description:
        'Returns an array with details about the balances available for all merchant accounts under your company account. For each merchant account, the response returns the following:\n\n\n* **Available funds**: The funds in the merchant account that have been settled and are available for use.\n\n\n* **Pending balance**: The funds in the merchant account that have not been settled yet.\n\n\n* **Next payout amount**: The amount that will be settled to your bank account with the next payout.\n\n\n* **Reserve**: The available amount to cover refunds, payouts, chargebacks, and other operational expenses that cannot be covered by your in-process funds.\n\n\n* **Deposit**: The amount withheld by Adyen to cover potential losses and liabilities due to payment processing.\n',
      operationId: 'get-balanceOverview-companies-companyAccountCode-balances',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CompanyBalancesSchema)),
              examples: {
                'Response code 200: balances overview for company account': {
                  summary: 'Response code 200: balances overview for company account',
                  description: 'Response code 200: balance details for company account',
                  value:
                    '{\n    "merchantBalancesOverview": [\n        {\n            "merchantAccount": "MERCHANT_ACCOUNT_1",\n            "availableFund": {\n                "value": 3191,\n                "currency": "EUR"\n            },\n            "pendingBalance": {\n                "value": -112845,\n                "currency": "EUR"\n            },\n            "nextPayout": {\n                "value": 3191,\n                "currency": "EUR"\n            },\n            "reserve": {\n                "value": 0,\n                "currency": "EUR"\n            }\n        },\n        {\n            "merchantAccount": "MERCHANT_ACCOUNT_2",\n            "availableFund": {\n                "value": 0,\n                "currency": "USD"\n            },\n            "reserve": {\n                "value": 0,\n                "currency": "USD"\n            },\n            "deposit": {\n                "value": 50000,\n                "currency": "USD"\n            }\n        }\n    }\n}\n',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ companyAccountCode: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ currency: Type.String({ minLength: 1 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceOverview/merchants/:merchantAccountCode/balances',
    describeRoute({
      tags: ['Balances overview'],
      summary: 'View all balances available for your merchant account.',
      description:
        'Returns an overview of the different balances available for the merchant account. This includes details about the following:\n\n\n* **Available funds**: The funds in the merchant account that have been settled and are available for use.\n\n\n* **Pending balance**: The funds in the merchant account that have not been settled yet.\n\n\n* **Next payout amount**: The amount that will be settled to your bank account with the next payout.\n\n\n* **Reserve**: The available amount to cover refunds, payouts, chargebacks, and other operational expenses that cannot be covered by your in-process funds.\n\n\n* **Deposit**: The amount withheld by Adyen to cover potential losses and liabilities due to payment processing.\n',
      operationId: 'get-balanceOverview-merchants-merchantAccountCode-balances',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MerchantBalanceSchema)),
              examples: {
                'Response code 200: balances overview for merchant account': {
                  summary: 'Response code 200: balances overview for merchant account',
                  description: 'Response code 200: balance details for merchant account',
                  value:
                    '{\n    "merchantBalancesOverview": [\n        {\n            "merchantAccount": "MERCHANT_ACCOUNT_1",\n            "availableFund": {\n                "value": 3191,\n                "currency": "EUR"\n            },\n            "pendingBalance": {\n                "value": -112845,\n                "currency": "EUR"\n            },\n            "nextPayout": {\n                "value": 3191,\n                "currency": "EUR"\n            },\n            "reserve": {\n                "value": 0,\n                "currency": "EUR"\n            }\n        },\n        {\n            "merchantAccount": "MERCHANT_ACCOUNT_2",\n            "availableFund": {\n                "value": 0,\n                "currency": "USD"\n            },\n            "reserve": {\n                "value": 0,\n                "currency": "USD"\n            },\n            "deposit": {\n                "value": 50000,\n                "currency": "USD"\n            }\n        }\n    }\n}\n',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ merchantAccountCode: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ currency: Type.String({ minLength: 1 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
