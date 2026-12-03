import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesIndicesSchema, IndicesMigrateReindexMigrateReindexSchema } from '../components'

export const migrationHandler = new Hono()
  .post(
    '/_migration/reindex/:index/_cancel',
    tbValidator('param', Type.Object({ index: TypesIndicesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_migration/reindex/:index/_status',
    tbValidator('param', Type.Object({ index: TypesIndicesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_migration/reindex',
    tbValidator('json', IndicesMigrateReindexMigrateReindexSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_migration/deprecations', (c) => { throw new Error('Not implemented') })
  .get('/_migration/system_features', (c) => { throw new Error('Not implemented') })
  .post('/_migration/system_features', (c) => { throw new Error('Not implemented') })
