import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VersionSchema } from '../components'

export const versionHandler = new Hono()
  .get('/version', (c) => { throw new Error('Not implemented') })
  .post('/version', sValidator('json', VersionSchema), (c) => { throw new Error('Not implemented') })
  .get('/version/:versionId', sValidator('param', v.object({ versionId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/version/:versionId',
    sValidator('param', v.object({ versionId: v.string() })),
    sValidator('json', VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/version/:versionId',
    sValidator('param', v.object({ versionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
