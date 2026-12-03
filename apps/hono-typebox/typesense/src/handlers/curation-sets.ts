import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CurationItemCreateSchemaSchema, CurationSetCreateSchemaSchema } from '../components'

export const curationSetsHandler = new Hono()
  .get('/curation_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/curation_sets/:curationSetName',
    tbValidator('param', Type.Object({ curationSetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName',
    tbValidator('param', Type.Object({ curationSetName: Type.String() })),
    tbValidator('json', CurationSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName',
    tbValidator('param', Type.Object({ curationSetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items',
    tbValidator('param', Type.Object({ curationSetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    tbValidator('param', Type.Object({ curationSetName: Type.String(), itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    tbValidator('param', Type.Object({ curationSetName: Type.String(), itemId: Type.String() })),
    tbValidator('json', CurationItemCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    tbValidator('param', Type.Object({ curationSetName: Type.String(), itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
