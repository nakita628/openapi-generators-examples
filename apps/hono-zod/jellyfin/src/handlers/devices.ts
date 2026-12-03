import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeviceOptionsDtoSchema } from '../components'

export const devicesHandler = new Hono()
  .get('/Devices', sValidator('query', z.object({ userId: z.uuid().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/Devices',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Devices/Info', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/Devices/Options', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Devices/Options',
    sValidator('query', z.object({ id: z.string() })),
    sValidator(
      'json',
      DeviceOptionsDtoSchema.meta({
        description: 'A dto representing custom options for a device.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
