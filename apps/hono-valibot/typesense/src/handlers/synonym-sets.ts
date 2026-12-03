import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SynonymItemUpsertSchemaSchema, SynonymSetCreateSchemaSchema } from '../components'

export const synonymSetsHandler = new Hono()
  .get('/synonym_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/synonym_sets/:synonymSetName',
    sValidator('param', v.object({ synonymSetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName',
    sValidator('param', v.object({ synonymSetName: v.string() })),
    sValidator('json', SynonymSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName',
    sValidator('param', v.object({ synonymSetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items',
    sValidator('param', v.object({ synonymSetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', v.object({ synonymSetName: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', v.object({ synonymSetName: v.string(), itemId: v.string() })),
    sValidator('json', SynonymItemUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', v.object({ synonymSetName: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
