import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NativeServiceNameSchema } from '../components'

export const nativeTriggersHandler = new Hono().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  sValidator(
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
  sValidator('json', type('unknown')),
  (c) => { throw new Error('Not implemented') },
)
