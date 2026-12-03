import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  describeRoute({
    description:
      'Get demographic information for a global telephone number, including city and country information, primary languages spoken, and mobile device identification.',
    operationId: 'getglobalnumberinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                Code: z.string().exactOptional(),
                Country: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                Language2: z.string().exactOptional(),
                Language3: z.string().exactOptional(),
                Mobile: z.string().exactOptional(),
                PrimaryCity: z.string().exactOptional(),
                PrimaryLanguage: z.string().exactOptional(),
                Region: z.string().exactOptional(),
                Wealth: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'Global telephone demographic information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'telephone number not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Get demographic information for a global telephone number',
    tags: ['Global Phone Number Information'],
  }),
  validator('query', z.object({ license: z.string(), intlnumber: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
