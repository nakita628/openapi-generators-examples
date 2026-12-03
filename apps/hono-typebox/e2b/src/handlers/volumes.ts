import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NewVolumeSchema } from '../components'

export const volumesHandler = new Hono()
  .get('/volumes', (c) => { throw new Error('Not implemented') })
  .post('/volumes', tbValidator('json', NewVolumeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/volumes/:volumeID',
    tbValidator('param', Type.Object({ volumeID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/:volumeID',
    tbValidator('param', Type.Object({ volumeID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
