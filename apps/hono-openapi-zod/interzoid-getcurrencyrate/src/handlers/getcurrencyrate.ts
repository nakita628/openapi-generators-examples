import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  describeRoute({
    description:
      'Use a currency symbol (EUR, GBP, CNY, JPY, AUD, etc.) to obtain a live currency foreign exchange rate for one US Dollar. See the API home page for list of all supported currencies.',
    operationId: 'getcurrencyrate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                Code: z.string().exactOptional(),
                Country: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                Name: z.string().exactOptional(),
                Rate: z.string().exactOptional(),
                Symbol: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'Currency rate data to one US Dollar',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'currency symbol not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a foreign currency rate for one US Dollar',
    tags: ['Currency Rates'],
  }),
  validator('query', z.object({ license: z.string(), symbol: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
