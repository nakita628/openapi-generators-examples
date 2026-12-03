import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JsonObjectSchema, LocationInputSchema } from '../components'

export const locationsHandler = new Hono()
  .get('/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/locations',
    sValidator(
      'query',
      v.partial(v.object({ dryRun: v.string(), onConflict: v.picklist(['refresh', 'reject']) })),
    ),
    sValidator('json', v.object({ target: v.string(), type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/by-query',
    sValidator(
      'json',
      v.partial(v.object({ cursor: v.string(), limit: v.number(), query: JsonObjectSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/locations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', LocationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/locations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/by-entity/:kind/:namespace/:name',
    sValidator('param', v.object({ kind: v.string(), namespace: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
