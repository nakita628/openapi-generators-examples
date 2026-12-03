import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const removeClientDeviceHandler = new Hono().post(
  '/remove_client_device',
  sValidator(
    'form',
    v.object({
      device_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The ID of the device to remove.\n'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
