import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const institutionsHandler = new Hono()
  .get('/institutions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/institutions/:institution_id/',
    sValidator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/nodes/',
    sValidator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/registrations/',
    sValidator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/users/',
    sValidator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
