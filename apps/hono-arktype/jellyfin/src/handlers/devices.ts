import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeviceOptionsDtoSchema } from '../components'

export const devicesHandler = new Hono()
  .get('/Devices', sValidator('query', type({ 'userId?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/Devices',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Devices/Info', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/Devices/Options', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Devices/Options',
    sValidator('query', type({ id: 'string' })),
    sValidator(
      'json',
      DeviceOptionsDtoSchema.describe('A dto representing custom options for a device.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
