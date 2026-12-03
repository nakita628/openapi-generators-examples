import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeviceProfileSchema } from '../components'

export const dlnaHandler = new Hono()
  .get('/Dlna/ProfileInfos', (c) => { throw new Error('Not implemented') })
  .post('/Dlna/Profiles', sValidator('json', DeviceProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/Dlna/Profiles/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/Dlna/Profiles/:profileId',
    sValidator('param', type({ profileId: type('string').describe('Profile Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/Profiles/:profileId',
    sValidator('param', type({ profileId: type('string').describe('Profile id.') })),
    sValidator('json', DeviceProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Dlna/Profiles/:profileId',
    sValidator('param', type({ profileId: type('string').describe('Profile id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/icons/:fileName',
    sValidator('param', type({ fileName: type('string').describe('The icon filename.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager.xml',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ConnectionManager/Control',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory.xml',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ContentDirectory/Control',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/MediaReceiverRegistrar/Control',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description.xml',
    sValidator('param', type({ serverId: type('string').describe('Server UUID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/icons/:fileName',
    sValidator(
      'param',
      type({
        serverId: type('string').describe('Server UUID.'),
        fileName: type('string').describe('The icon filename.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
