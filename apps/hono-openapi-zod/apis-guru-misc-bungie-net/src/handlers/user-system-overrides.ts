import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                DetailedErrorTrace: z.string().exactOptional(),
                ErrorCode: z.int32().exactOptional(),
                ErrorStatus: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                MessageData: z.record(z.string(), z.string()).exactOptional(),
                Response: z.record(z.string(), CommonModelsCoreSystemSchema).exactOptional(),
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
