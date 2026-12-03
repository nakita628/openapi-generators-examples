import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                DetailedErrorTrace: z.string().exactOptional(),
                ErrorCode: z.int32().exactOptional(),
                ErrorStatus: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                MessageData: z.record(z.string(), z.string()).exactOptional(),
                Response: z.record(z.string(), z.string()).exactOptional(),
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
  (c) => { throw new Error('Not implemented') },
)
