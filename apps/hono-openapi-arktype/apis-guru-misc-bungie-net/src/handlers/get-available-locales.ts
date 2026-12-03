import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const getAvailableLocalesHandler = new Hono().get(
  '/GetAvailableLocales/',
  describeRoute({
    deprecated: false,
    description: 'List of available localization cultures',
    operationId: '.GetAvailableLocales',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              type({
                'DetailedErrorTrace?': 'string',
                'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                'ErrorStatus?': 'string',
                'Message?': 'string',
                'MessageData?': type({ '[string]': 'string' }),
                'Response?': type({ '[string]': 'string' }),
                'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
              }),
            ),
          },
        },
        description:
          'Look at the Response property for more information about the nature of this response',
      },
    },
    tags: [''],
  }),
  (c) => { throw new Error('Not implemented') },
)
