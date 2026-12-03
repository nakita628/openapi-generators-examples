import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeviceProfileSchema } from '../components'

export const dlnaHandler = new Hono()
  .get('/Dlna/ProfileInfos', (c) => { throw new Error('Not implemented') })
  .post('/Dlna/Profiles', sValidator('json', DeviceProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/Dlna/Profiles/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/Dlna/Profiles/:profileId',
    sValidator('param', z.object({ profileId: z.string().meta({ description: 'Profile Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/Profiles/:profileId',
    sValidator('param', z.object({ profileId: z.string().meta({ description: 'Profile id.' }) })),
    sValidator('json', DeviceProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Dlna/Profiles/:profileId',
    sValidator('param', z.object({ profileId: z.string().meta({ description: 'Profile id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/icons/:fileName',
    sValidator(
      'param',
      z.object({ fileName: z.string().meta({ description: 'The icon filename.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager.xml',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ConnectionManager/Control',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory.xml',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ContentDirectory/Control',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/MediaReceiverRegistrar/Control',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description.xml',
    sValidator('param', z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/icons/:fileName',
    sValidator(
      'param',
      z.object({
        serverId: z.string().meta({ description: 'Server UUID.' }),
        fileName: z.string().meta({ description: 'The icon filename.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
