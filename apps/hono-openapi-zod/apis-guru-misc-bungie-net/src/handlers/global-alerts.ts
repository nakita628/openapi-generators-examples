import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                DetailedErrorTrace: z.string().exactOptional(),
                ErrorCode: z.int32().exactOptional(),
                ErrorStatus: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                MessageData: z.record(z.string(), z.string()).exactOptional(),
                Response: z.array(GlobalAlertSchema).exactOptional(),
                ThrottleSeconds: z.int32().exactOptional(),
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
  validator('query', z.object({ includestreaming: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
