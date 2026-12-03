import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const languagesHandler = new Hono().get(
  '/languages/:type',
  describeRoute({
    description: 'Get a list of all langauges, including names and codes.',
    operationId: 'Get languages',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  { code: 'en', name: 'English' },
                  { code: 'it', name: 'Italian' },
                  { code: 'pl', name: 'Polish' },
                ],
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get languages',
    tags: ['Languages'],
  }),
  validator('param', type({ type: "'movies' | 'shows'" })),
  validator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
