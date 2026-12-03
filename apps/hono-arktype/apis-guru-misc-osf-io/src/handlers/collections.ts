import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsHandler = new Hono()
  .get('/collections/', (c) => { throw new Error('Not implemented') })
  .post('/collections/', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_id/',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', type({ collection_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator('param', type({ collection_id: 'string', cgm_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator('param', type({ collection_id: 'string', cgm_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator('param', type({ collection_id: 'string', cgm_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator('param', type({ collection_id: 'string', cgm_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator('param', type({ collection_id: 'string', cgm_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/subjects/',
    sValidator('param', type({ collection_id: 'string', cgm_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', type({ collection_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', type({ collection_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_preprints/',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', type({ collection_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', type({ collection_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
