import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { AuthFailedSchema, RateLimitSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    description:
      'Get the current credit balance and number of free API calls.\n\nNotes:\n\n* Balance changes may be delayed by several seconds. To locally keep track of your credit balance, you should therefore only call this endpoint initially (or e.g. when the user manually triggers a refresh), then use the `X-Credits-Charged` response header returned with each image processing response to adjust the local balance.\n\n* The "*sizes*" field is always "all", is deprecated and will soon be removed.\n',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              type({
                'data?': type({
                  'attributes?': type({
                    'api?': type({ 'free_calls?': 'number.integer', 'sizes?': 'string' }),
                    'credits?': type({
                      'enterprise?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'payg?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'subscription?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'total?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                    }),
                  }),
                }),
              }),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: { '*/*': { schema: resolver(AuthFailedSchema) } },
        description: 'Error: Authentication failed',
      },
      '429': {
        content: { '*/*': { schema: resolver(RateLimitSchema) } },
        description: 'Error: Rate limit exceeded',
      },
    },
    summary: 'Fetch credit balance and free API calls.',
    tags: ['Fetch account info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
