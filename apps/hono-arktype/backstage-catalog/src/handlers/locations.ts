import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { JsonObjectSchema, LocationInputSchema } from '../components'

export const locationsHandler = new Hono()
  .get('/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/locations',
    sValidator('query', type({ 'dryRun?': 'string', 'onConflict?': "'refresh' | 'reject'" })),
    sValidator('json', type({ target: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/by-query',
    sValidator(
      'json',
      type({ 'cursor?': 'string', 'limit?': 'number', 'query?': JsonObjectSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/locations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/locations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', LocationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/locations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/by-entity/:kind/:namespace/:name',
    sValidator('param', type({ kind: 'string', namespace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
