import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .object({ hash: z.string().min(1), username: z.string().min(1) })
                .meta({ description: '' }),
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
    z
      .object({
        email: z.string().min(1),
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        username: z.string().min(1),
      })
      .meta({ description: '' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
