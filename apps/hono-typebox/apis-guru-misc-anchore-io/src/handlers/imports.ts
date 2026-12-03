import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImagePackageManifestSchema } from '../components'

export const importsHandler = new Hono()
  .get('/imports/images', (c) => { throw new Error('Not implemented') })
  .post('/imports/images', (c) => { throw new Error('Not implemented') })
  .get(
    '/imports/images/:operation_id',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/images/:operation_id',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/dockerfile',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/dockerfile',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/image_config',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/image_config',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/manifest',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/manifest',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/packages',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/packages',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    tbValidator('json', ImagePackageManifestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/parent_manifest',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/parent_manifest',
    tbValidator('param', Type.Object({ operation_id: Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
