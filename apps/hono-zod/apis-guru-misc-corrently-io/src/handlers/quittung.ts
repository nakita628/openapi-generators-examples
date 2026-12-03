import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const quittungHandler = new Hono()
  .post(
    '/quittung/commit',
    sValidator('json', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/create',
    sValidator('json', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/prepare',
    sValidator('json', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tse',
    sValidator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsedata',
    sValidator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsesignature',
    sValidator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quittung/zugferd',
    sValidator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
