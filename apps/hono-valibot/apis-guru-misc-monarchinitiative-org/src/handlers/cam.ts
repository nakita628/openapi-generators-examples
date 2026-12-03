import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const camHandler = new Hono()
  .get(
    '/cam/activity',
    sValidator('query', v.partial(v.object({ title: v.string(), contributor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instance/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ title: v.string(), contributor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/instances', (c) => { throw new Error('Not implemented') })
  .get('/cam/model', (c) => { throw new Error('Not implemented') })
  .get('/cam/model/contributors', (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/model/properties',
    sValidator('query', v.partial(v.object({ title: v.string(), contributor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/property_values',
    sValidator('query', v.partial(v.object({ title: v.string(), contributor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/query',
    sValidator('query', v.partial(v.object({ title: v.string(), contributor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/model/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/physical_interaction',
    sValidator('query', v.partial(v.object({ title: v.string(), contributor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
