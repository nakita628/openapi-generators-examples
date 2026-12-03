import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const removeClientDeviceHandler = new Hono().post(
  '/remove_client_device',
  sValidator(
    'form',
    z.object({
      device_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'The ID of the device to remove.\n', examples: [2] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
