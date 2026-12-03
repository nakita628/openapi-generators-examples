import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const networksHandler = new Hono().get(
  '/networks',
  describeRoute({
    description: 'Get a list of all TV networks, including the name.',
    operationId: 'Get networks',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: { value: [{ name: 'A&E' }, { name: 'ABC (US)' }, { name: 'AMC' }] },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get networks',
    tags: ['Networks'],
  }),
  validator(
    'header',
    v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
