import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SynonymItemUpsertSchemaSchema, SynonymSetCreateSchemaSchema } from '../components'

export const synonymSetsHandler = new Hono()
  .get('/synonym_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/synonym_sets/:synonymSetName',
    sValidator('param', type({ synonymSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName',
    sValidator('param', type({ synonymSetName: 'string' })),
    sValidator('json', SynonymSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName',
    sValidator('param', type({ synonymSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items',
    sValidator('param', type({ synonymSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', type({ synonymSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', type({ synonymSetName: 'string', itemId: 'string' })),
    sValidator('json', SynonymItemUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', type({ synonymSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
