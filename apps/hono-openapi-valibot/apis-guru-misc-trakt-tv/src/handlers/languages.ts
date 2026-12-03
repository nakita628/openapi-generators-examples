import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('param', v.object({ type: v.picklist(['movies', 'shows']) })),
  validator(
    'header',
    v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
