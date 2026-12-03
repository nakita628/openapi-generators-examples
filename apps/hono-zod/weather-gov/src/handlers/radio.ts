import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const radioHandler = new Hono()
  .get('/radio', sValidator('query', z.object({ cursor: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get('/radio/:callSign', sValidator('param', z.object({ callSign: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/radio/:callSign/broadcast',
    sValidator('param', z.object({ callSign: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
