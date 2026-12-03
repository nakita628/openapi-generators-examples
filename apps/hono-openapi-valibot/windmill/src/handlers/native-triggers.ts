import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
    },
  }),
  validator(
    'param',
    v.object({
      service_name: NativeServiceNameSchema,
      workspace_id: v.string(),
      internal_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  validator('json', v.any()),
  (c) => { throw new Error('Not implemented') },
)
