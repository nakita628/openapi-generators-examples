import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  DetailedErrorTrace: Schema.optionalKey(Schema.String),
                  ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  ErrorStatus: Schema.optionalKey(Schema.String),
                  Message: Schema.optionalKey(Schema.String),
                  MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                  Response: Schema.optionalKey(CommonModelsCoreSettingsConfigurationSchema),
                  ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
