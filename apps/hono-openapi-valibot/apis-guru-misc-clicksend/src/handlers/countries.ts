import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const countriesHandler = new Hono().get(
  '/countries',
  describeRoute({
    description: '',
    operationId: 'Get all Countries',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: [
                    { code: 'AF', value: 'Afghanistan' },
                    { code: 'AU', value: 'Australia' },
                    { code: 'FI', value: 'Finland' },
                    { code: 'FR', value: 'France' },
                    { code: 'AE', value: 'United Arab Emirates' },
                    { code: 'GB', value: 'United Kingdom' },
                    { code: 'US', value: 'United States of America' },
                    { code: 'ZW', value: 'Zimbabwe' },
                  ],
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'List of Countries.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get all Countries',
    tags: ['Countries'],
  }),
  (c) => { throw new Error('Not implemented') },
)
