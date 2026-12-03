import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GlobalAlertSchema } from '../components'

export const globalAlertsHandler = new Hono().get(
  '/GlobalAlerts/',
  describeRoute({
    deprecated: false,
    description:
      'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
    operationId: '.GetGlobalAlerts',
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
                'Response?': type(GlobalAlertSchema).array(),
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
  validator(
    'query',
    type({
      'includestreaming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
