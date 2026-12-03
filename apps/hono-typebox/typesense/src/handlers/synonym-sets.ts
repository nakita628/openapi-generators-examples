import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SynonymItemUpsertSchemaSchema, SynonymSetCreateSchemaSchema } from '../components'

export const synonymSetsHandler = new Hono()
  .get('/synonym_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/synonym_sets/:synonymSetName',
    tbValidator('param', Type.Object({ synonymSetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName',
    tbValidator('param', Type.Object({ synonymSetName: Type.String() })),
    tbValidator('json', SynonymSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName',
    tbValidator('param', Type.Object({ synonymSetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items',
    tbValidator('param', Type.Object({ synonymSetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items/:itemId',
    tbValidator('param', Type.Object({ synonymSetName: Type.String(), itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName/items/:itemId',
    tbValidator('param', Type.Object({ synonymSetName: Type.String(), itemId: Type.String() })),
    tbValidator('json', SynonymItemUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName/items/:itemId',
    tbValidator('param', Type.Object({ synonymSetName: Type.String(), itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
