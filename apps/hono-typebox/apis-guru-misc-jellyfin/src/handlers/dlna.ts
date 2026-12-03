import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeviceProfileSchema } from '../components'

export const dlnaHandler = new Hono()
  .get('/Dlna/ProfileInfos', (c) => { throw new Error('Not implemented') })
  .post('/Dlna/Profiles', tbValidator('json', DeviceProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/Dlna/Profiles/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/Dlna/Profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: Type.String({ description: 'Profile Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/Profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: Type.String({ description: 'Profile id.' }) })),
    tbValidator('json', DeviceProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Dlna/Profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: Type.String({ description: 'Profile id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/icons/:fileName',
    tbValidator(
      'param',
      Type.Object({ fileName: Type.String({ description: 'The icon filename.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager.xml',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ConnectionManager/Control',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory.xml',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ContentDirectory/Control',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/MediaReceiverRegistrar/Control',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description.xml',
    tbValidator('param', Type.Object({ serverId: Type.String({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/icons/:fileName',
    tbValidator(
      'param',
      Type.Object({
        serverId: Type.String({ description: 'Server UUID.' }),
        fileName: Type.String({ description: 'The icon filename.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
