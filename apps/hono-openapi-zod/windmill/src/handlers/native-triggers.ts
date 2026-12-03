import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'text/plain': { schema: resolver(z.string()) } },
      },
    },
  }),
  validator(
    'param',
    z.object({
      service_name: NativeServiceNameSchema,
      workspace_id: z.string(),
      internal_id: z.coerce.bigint().pipe(z.int64()),
    }),
  ),
  validator('json', z.any()),
  (c) => { throw new Error('Not implemented') },
)
