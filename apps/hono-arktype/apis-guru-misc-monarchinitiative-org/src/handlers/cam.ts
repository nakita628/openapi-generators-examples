import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const camHandler = new Hono()
  .get(
    '/cam/activity',
    sValidator('query', type({ 'title?': 'string', 'contributor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instance/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'title?': 'string', 'contributor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/instances', (c) => { throw new Error('Not implemented') })
  .get('/cam/model', (c) => { throw new Error('Not implemented') })
  .get('/cam/model/contributors', (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/model/properties',
    sValidator('query', type({ 'title?': 'string', 'contributor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/property_values',
    sValidator('query', type({ 'title?': 'string', 'contributor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/query',
    sValidator('query', type({ 'title?': 'string', 'contributor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/model/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/physical_interaction',
    sValidator('query', type({ 'title?': 'string', 'contributor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
