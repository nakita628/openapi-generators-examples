import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                hash: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                username: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }).describe(''),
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
    type({
      email: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      firstName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      lastName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      username: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
  ),
  (c) => { throw new Error('Not implemented') },
)
