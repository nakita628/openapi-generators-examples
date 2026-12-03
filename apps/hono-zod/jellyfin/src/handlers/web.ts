import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    sValidator('query', z.object({ enableInMainMenu: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
