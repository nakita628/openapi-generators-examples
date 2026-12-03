import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CurationItemCreateSchemaSchema, CurationSetCreateSchemaSchema } from '../components'

export const curationSetsHandler = new Hono()
  .get('/curation_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/curation_sets/:curationSetName',
    sValidator('param', type({ curationSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName',
    sValidator('param', type({ curationSetName: 'string' })),
    sValidator('json', CurationSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName',
    sValidator('param', type({ curationSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items',
    sValidator('param', type({ curationSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', type({ curationSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', type({ curationSetName: 'string', itemId: 'string' })),
    sValidator('json', CurationItemCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', type({ curationSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
