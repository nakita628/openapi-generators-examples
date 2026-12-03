import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImagePackageManifestSchema } from '../components'

export const importsHandler = new Hono()
  .get('/imports/images', (c) => { throw new Error('Not implemented') })
  .post('/imports/images', (c) => { throw new Error('Not implemented') })
  .get(
    '/imports/images/:operation_id',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/images/:operation_id',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/image_config',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/image_config',
    sValidator('param', type({ operation_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/manifest',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/manifest',
    sValidator('param', type({ operation_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/packages',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/packages',
    sValidator('param', type({ operation_id: 'string' })),
    sValidator('json', ImagePackageManifestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', type({ operation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', type({ operation_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
