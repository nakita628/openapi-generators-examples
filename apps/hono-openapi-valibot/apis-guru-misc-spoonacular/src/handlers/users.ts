import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const usersHandler = new Hono().post(
  '/users/connect',
  describeRoute({
    deprecated: false,
    description:
      "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
    externalDocs: {
      description: 'Read entire docs',
      url: 'https://spoonacular.com/food-api/docs#Connect-User',
    },
    operationId: 'connectUser',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'example-1': { value: { hash: 'q572587bq2405724q05', username: 'api_123_user' } },
            },
            schema: resolver(
              v.pipe(
                v.object({
                  hash: v.pipe(v.string(), v.minCodePoints(1)),
                  username: v.pipe(v.string(), v.minCodePoints(1)),
                }),
                v.description(''),
              ),
            ),
          },
        },
        description: 'Success',
        headers: {},
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
    },
    summary: 'Connect User',
    tags: ['meal planning'],
  }),
  validator(
    'json',
    v.pipe(
      v.object({
        email: v.pipe(v.string(), v.minCodePoints(1)),
        firstName: v.pipe(v.string(), v.minCodePoints(1)),
        lastName: v.pipe(v.string(), v.minCodePoints(1)),
        username: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
