import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VersionSchema } from '../components'

export const versionHandler = new Hono()
  .get('/version', (c) => { throw new Error('Not implemented') })
  .post('/version', sValidator('json', VersionSchema), (c) => { throw new Error('Not implemented') })
  .get('/version/:versionId', sValidator('param', z.object({ versionId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/version/:versionId',
    sValidator('param', z.object({ versionId: z.string() })),
    sValidator('json', VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/version/:versionId',
    sValidator('param', z.object({ versionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
