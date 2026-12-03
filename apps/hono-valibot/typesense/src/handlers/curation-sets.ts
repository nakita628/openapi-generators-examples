import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CurationItemCreateSchemaSchema, CurationSetCreateSchemaSchema } from '../components'

export const curationSetsHandler = new Hono()
  .get('/curation_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/curation_sets/:curationSetName',
    sValidator('param', v.object({ curationSetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName',
    sValidator('param', v.object({ curationSetName: v.string() })),
    sValidator('json', CurationSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName',
    sValidator('param', v.object({ curationSetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items',
    sValidator('param', v.object({ curationSetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', v.object({ curationSetName: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', v.object({ curationSetName: v.string(), itemId: v.string() })),
    sValidator('json', CurationItemCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', v.object({ curationSetName: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
