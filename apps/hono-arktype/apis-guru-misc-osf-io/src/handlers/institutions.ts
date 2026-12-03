import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const institutionsHandler = new Hono()
  .get('/institutions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/institutions/:institution_id/',
    sValidator('param', type({ institution_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/nodes/',
    sValidator('param', type({ institution_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/registrations/',
    sValidator('param', type({ institution_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/users/',
    sValidator('param', type({ institution_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
