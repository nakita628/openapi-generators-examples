import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
                  Response: CommonModelsCoreSettingsConfigurationSchema,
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
  (c) => { throw new Error('Not implemented') },
)
