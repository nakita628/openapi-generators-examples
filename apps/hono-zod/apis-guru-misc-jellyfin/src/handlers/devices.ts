import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeviceOptionsSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    sValidator(
      'query',
      z.object({
        supportsSync: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Gets or sets a value indicating whether [supports synchronize].',
              }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the user identifier.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Devices',
    sValidator('query', z.object({ id: z.string().meta({ description: 'Device Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Info',
    sValidator('query', z.object({ id: z.string().meta({ description: 'Device Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Options',
    sValidator('query', z.object({ id: z.string().meta({ description: 'Device Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Devices/Options',
    sValidator('query', z.object({ id: z.string().meta({ description: 'Device Id.' }) })),
    sValidator('json', DeviceOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
