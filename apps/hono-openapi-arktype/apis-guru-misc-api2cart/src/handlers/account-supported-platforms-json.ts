import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const accountSupportedPlatformsJsonHandler = new Hono().get(
  '/account.supported_platforms.json',
  describeRoute({
    description: 'Get list of supported platforms',
    operationId: 'AccountSupportedPlatforms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'supported_platforms?': type(
                    type({
                      'cart_id?': 'string',
                      'cart_method?': 'string',
                      'cart_name?': 'string',
                      'cart_versions?': 'string',
                      'params?': type({
                        'additional?': type(
                          type({ 'description?': 'string', 'name?': 'string' }),
                        ).array(),
                        'required?': type(
                          type(type({ 'description?': 'string', 'name?': 'string' })).array(),
                        ).array(),
                      }),
                    }),
                  ).array(),
                }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
