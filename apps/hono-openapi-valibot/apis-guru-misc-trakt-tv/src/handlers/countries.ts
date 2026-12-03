import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('param', v.object({ type: v.picklist(['movies', 'shows']) })),
  validator(
    'header',
    v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
