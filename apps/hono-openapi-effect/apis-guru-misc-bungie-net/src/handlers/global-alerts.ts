import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  DetailedErrorTrace: Schema.optionalKey(Schema.String),
                  ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  ErrorStatus: Schema.optionalKey(Schema.String),
                  Message: Schema.optionalKey(Schema.String),
                  MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                  Response: Schema.optionalKey(Schema.Array(GlobalAlertSchema)),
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
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        includestreaming: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
