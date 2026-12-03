import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { CommonModelsCoreSettingsConfigurationSchema } from '../components'

export const settingsHandler = new Hono().get(
  '/Settings/',
  describeRoute({
    deprecated: false,
    description: 'Get the common settings used by the Bungie.Net environment.',
    operationId: '.GetCommonSettings',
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
                'Response?': CommonModelsCoreSettingsConfigurationSchema,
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
