import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SynonymItemUpsertSchemaSchema, SynonymSetCreateSchemaSchema } from '../components'

export const synonymSetsHandler = new Hono()
  .get('/synonym_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/synonym_sets/:synonymSetName',
    sValidator('param', z.object({ synonymSetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName',
    sValidator('param', z.object({ synonymSetName: z.string() })),
    sValidator('json', SynonymSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName',
    sValidator('param', z.object({ synonymSetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items',
    sValidator('param', z.object({ synonymSetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', z.object({ synonymSetName: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', z.object({ synonymSetName: z.string(), itemId: z.string() })),
    sValidator('json', SynonymItemUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName/items/:itemId',
    sValidator('param', z.object({ synonymSetName: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
