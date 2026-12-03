import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CurrenciesSchema, CurrencySchema } from '../components'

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
              schema: resolver(CurrenciesSchema),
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
    validator('query', type({ 'where?': 'string', 'order?': 'string' })),
    validator('header', type({ 'xero-tenant-id': 'string' })),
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
              schema: resolver(CurrenciesSchema),
              example: { Currencies: [{ Code: 'USD', Description: 'United States Dollar' }] },
            },
          },
        },
      },
    }),
    validator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    validator('json', CurrencySchema),
    (c) => { throw new Error('Not implemented') },
  )
