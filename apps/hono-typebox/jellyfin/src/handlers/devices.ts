import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeviceOptionsDtoSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Devices',
    tbValidator('query', Type.Object({ id: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Devices/Info', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/Devices/Options', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Devices/Options',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator('json', DeviceOptionsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
