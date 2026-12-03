import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurationItemCreateSchemaSchema, CurationSetCreateSchemaSchema } from '../components'

export const curationSetsHandler = new Hono()
  .get('/curation_sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/curation_sets/:curationSetName',
    sValidator('param', z.object({ curationSetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName',
    sValidator('param', z.object({ curationSetName: z.string() })),
    sValidator('json', CurationSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName',
    sValidator('param', z.object({ curationSetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items',
    sValidator('param', z.object({ curationSetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', z.object({ curationSetName: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', z.object({ curationSetName: z.string(), itemId: z.string() })),
    sValidator('json', CurationItemCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    sValidator('param', z.object({ curationSetName: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
