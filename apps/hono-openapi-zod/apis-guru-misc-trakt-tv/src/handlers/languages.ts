import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
