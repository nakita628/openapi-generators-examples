import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  DetailedErrorTrace: v.string(),
                  ErrorCode: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  ErrorStatus: v.string(),
                  Message: v.string(),
                  MessageData: v.record(v.string(), v.string()),
                  Response: v.array(GlobalAlertSchema),
                  ThrottleSeconds: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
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
    v.partial(
      v.object({
        includestreaming: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
