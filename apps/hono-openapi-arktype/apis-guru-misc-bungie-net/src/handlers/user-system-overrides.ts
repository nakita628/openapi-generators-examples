import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { CommonModelsCoreSystemSchema } from '../components'

export const userSystemOverridesHandler = new Hono().get(
  '/UserSystemOverrides/',
  describeRoute({
    deprecated: false,
    description:
      'Get the user-specific system overrides that should be respected alongside common systems.',
    operationId: '.GetUserSystemOverrides',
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
                'Response?': type({ '[string]': CommonModelsCoreSystemSchema }),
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
