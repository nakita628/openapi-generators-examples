import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeviceProfileSchema } from '../components'

export const dlnaHandler = new Hono()
  .get('/Dlna/ProfileInfos', (c) => { throw new Error('Not implemented') })
  .post('/Dlna/Profiles', sValidator('json', DeviceProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/Dlna/Profiles/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/Dlna/Profiles/:profileId',
    sValidator('param', v.object({ profileId: v.pipe(v.string(), v.description('Profile Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/Profiles/:profileId',
    sValidator('param', v.object({ profileId: v.pipe(v.string(), v.description('Profile id.')) })),
    sValidator('json', DeviceProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Dlna/Profiles/:profileId',
    sValidator('param', v.object({ profileId: v.pipe(v.string(), v.description('Profile id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/icons/:fileName',
    sValidator(
      'param',
      v.object({ fileName: v.pipe(v.string(), v.description('The icon filename.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager.xml',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ConnectionManager/Control',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory.xml',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ContentDirectory/Control',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/MediaReceiverRegistrar/Control',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description.xml',
    sValidator('param', v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/icons/:fileName',
    sValidator(
      'param',
      v.object({
        serverId: v.pipe(v.string(), v.description('Server UUID.')),
        fileName: v.pipe(v.string(), v.description('The icon filename.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
