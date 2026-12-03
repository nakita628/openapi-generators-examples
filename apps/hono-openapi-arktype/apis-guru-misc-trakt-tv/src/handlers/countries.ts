import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const countriesHandler = new Hono().get(
  '/countries/:type',
  describeRoute({
    description: 'Get a list of all countries, including names and codes.',
    operationId: 'Get countries',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  { code: 'au', name: 'Australia' },
                  { code: 'ja', name: 'Japan' },
                  { code: 'us', name: 'United States' },
                ],
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get countries',
    tags: ['Countries'],
  }),
  validator('param', type({ type: "'movies' | 'shows'" })),
  validator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
