import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
  validator('param', z.object({ type: z.enum(['movies', 'shows']) })),
  validator(
    'header',
    z.object({
      'trakt-api-version': z.string().exactOptional(),
      'trakt-api-key': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
