import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NativeServiceNameSchema } from '../components'

export const nativeTriggersHandler = new Hono().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  sValidator(
    'param',
    z.object({
      service_name: NativeServiceNameSchema,
      workspace_id: z.string(),
      internal_id: z.coerce.bigint().pipe(z.int64()),
    }),
  ),
  sValidator('json', z.any()),
  (c) => { throw new Error('Not implemented') },
)
