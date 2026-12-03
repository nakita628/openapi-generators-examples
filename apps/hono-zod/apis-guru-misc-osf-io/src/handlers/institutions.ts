import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const institutionsHandler = new Hono()
  .get('/institutions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/institutions/:institution_id/',
    sValidator('param', z.object({ institution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/nodes/',
    sValidator('param', z.object({ institution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/registrations/',
    sValidator('param', z.object({ institution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/users/',
    sValidator('param', z.object({ institution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
