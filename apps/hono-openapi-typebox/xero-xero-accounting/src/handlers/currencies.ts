import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CurrenciesSchema, CurrencySchema } from '../components'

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

export const currenciesHandler = new Hono()
  .get(
    '/Currencies',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getCurrencies',
      summary: 'Retrieves currencies for your Xero organisation',
      responses: {
        '200': {
          description: 'Success - return response of type Currencies array with all Currencies',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CurrenciesSchema)),
              example: {
                Id: 'e6803fc8-8035-4251-b3e4-39d6b2de0f4a',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552322853043)/',
                Currencies: [{ Code: 'NZD', Description: 'New Zealand Dollar' }],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Currencies',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'createCurrency',
      summary: 'Create a new currency for a Xero organisation',
      responses: {
        '200': {
          description:
            'Unsupported - return response incorrect exception, API is not able to create new Currency',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CurrenciesSchema)),
              example: { Currencies: [{ Code: 'USD', Description: 'United States Dollar' }] },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CurrencySchema)),
    (c) => { throw new Error('Not implemented') },
  )
