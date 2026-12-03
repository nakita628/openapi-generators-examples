import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { NativeServiceNameSchema } from '../components'

export const nativeTriggersHandler = new Hono().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  tbValidator(
    'param',
    Type.Object({
      service_name: NativeServiceNameSchema,
      workspace_id: Type.String(),
      internal_id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  tbValidator('json', Type.Any()),
  (c) => { throw new Error('Not implemented') },
)
