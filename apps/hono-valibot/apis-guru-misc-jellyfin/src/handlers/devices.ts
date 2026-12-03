import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeviceOptionsSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    sValidator(
      'query',
      v.partial(
        v.object({
          supportsSync: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Gets or sets a value indicating whether [supports synchronize].'),
          ),
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the user identifier.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Devices',
    sValidator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Info',
    sValidator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Options',
    sValidator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Devices/Options',
    sValidator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
    sValidator('json', DeviceOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
