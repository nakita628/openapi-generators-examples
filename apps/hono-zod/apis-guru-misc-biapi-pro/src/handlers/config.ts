import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const configHandler = new Hono()
  .get('/config', sValidator('query', z.object({ search: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post('/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/config/logs',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
