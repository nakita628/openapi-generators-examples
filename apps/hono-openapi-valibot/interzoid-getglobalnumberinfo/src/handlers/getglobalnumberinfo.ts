import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  Code: v.string(),
                  Country: v.string(),
                  Credits: v.string(),
                  Language2: v.string(),
                  Language3: v.string(),
                  Mobile: v.string(),
                  PrimaryCity: v.string(),
                  PrimaryLanguage: v.string(),
                  Region: v.string(),
                  Wealth: v.string(),
                }),
              ),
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
  validator('query', v.object({ license: v.string(), intlnumber: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
