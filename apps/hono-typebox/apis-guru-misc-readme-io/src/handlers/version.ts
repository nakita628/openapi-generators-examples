import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VersionSchema } from '../components'

export const versionHandler = new Hono()
  .get('/version', (c) => { throw new Error('Not implemented') })
  .post('/version', tbValidator('json', VersionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/version/:versionId',
    tbValidator('param', Type.Object({ versionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/version/:versionId',
    tbValidator('param', Type.Object({ versionId: Type.String() })),
    tbValidator('json', VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/version/:versionId',
    tbValidator('param', Type.Object({ versionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
