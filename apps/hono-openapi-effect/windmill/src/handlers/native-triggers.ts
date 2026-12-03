import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { NativeServiceNameSchema } from '../components'

export const nativeTriggersHandler = new Hono().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  describeRoute({
    summary: 'receive webhook from external native trigger service',
    operationId: 'nativeTriggerWebhook',
    tags: ['native_trigger'],
    responses: {
      '200': {
        description: 'webhook received successfully',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        service_name: NativeServiceNameSchema,
        workspace_id: Schema.String,
        internal_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
  (c) => { throw new Error('Not implemented') },
)
