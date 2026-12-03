import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const servicesHandler = new Hono()
  .get(
    '/services/active',
    sValidator('query', z.object({ nameEquals: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/all',
    sValidator('query', z.object({ nameEquals: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
