import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                DetailedErrorTrace: z.string().exactOptional(),
                ErrorCode: z.int32().exactOptional(),
                ErrorStatus: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                MessageData: z.record(z.string(), z.string()).exactOptional(),
                Response: CommonModelsCoreSettingsConfigurationSchema.exactOptional(),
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
