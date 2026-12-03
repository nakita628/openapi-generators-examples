import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  validator(
    'param',
    type({
      service_name: NativeServiceNameSchema,
      workspace_id: 'string',
      internal_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  validator('json', type('unknown')),
  (c) => { throw new Error('Not implemented') },
)
