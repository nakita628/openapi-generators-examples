import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImagePackageManifestSchema } from '../components'

export const importsHandler = new Hono()
  .get('/imports/images', (c) => { throw new Error('Not implemented') })
  .post('/imports/images', (c) => { throw new Error('Not implemented') })
  .get(
    '/imports/images/:operation_id',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/images/:operation_id',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/image_config',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/image_config',
    sValidator('param', z.object({ operation_id: z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/manifest',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/manifest',
    sValidator('param', z.object({ operation_id: z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/packages',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/packages',
    sValidator('param', z.object({ operation_id: z.string() })),
    sValidator('json', ImagePackageManifestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', z.object({ operation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', z.object({ operation_id: z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
