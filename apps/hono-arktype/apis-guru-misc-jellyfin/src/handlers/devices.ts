import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeviceOptionsSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    sValidator(
      'query',
      type({
        'supportsSync?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Gets or sets a value indicating whether [supports synchronize].'),
        ),
        'userId?': type('string.uuid | null').describe('Gets or sets the user identifier.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Devices',
    sValidator('query', type({ id: type('string').describe('Device Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Info',
    sValidator('query', type({ id: type('string').describe('Device Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Options',
    sValidator('query', type({ id: type('string').describe('Device Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Devices/Options',
    sValidator('query', type({ id: type('string').describe('Device Id.') })),
    sValidator('json', DeviceOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
