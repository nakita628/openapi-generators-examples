import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const convertcurrencyHandler = new Hono().get(
  '/convertcurrency',
  describeRoute({
    description:
      'Provide an amount in one currency (EUR, GBP, CNY, JPY, AUD, etc.), and also a second currency to convert it to. The API will return the result using current foreign exchange rates. See the API home page for a list of all supported currencies.',
    operationId: 'convertcurrency',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                Code: z.string().exactOptional(),
                Converted: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                Currency: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'Currency rate data to one US DOllar',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'currency symbol not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Converts amount in one currency to that of another',
    tags: ['Live Currency Rate Conversion'],
  }),
  validator(
    'query',
    z.object({ license: z.string(), from: z.string(), to: z.string(), amount: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
