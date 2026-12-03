import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImagePackageManifestSchema } from '../components'

export const importsHandler = new Hono()
  .get('/imports/images', (c) => { throw new Error('Not implemented') })
  .post('/imports/images', (c) => { throw new Error('Not implemented') })
  .get(
    '/imports/images/:operation_id',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/images/:operation_id',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/image_config',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/image_config',
    sValidator('param', v.object({ operation_id: v.string() })),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/manifest',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/manifest',
    sValidator('param', v.object({ operation_id: v.string() })),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/packages',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/packages',
    sValidator('param', v.object({ operation_id: v.string() })),
    sValidator('json', ImagePackageManifestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', v.object({ operation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', v.object({ operation_id: v.string() })),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
