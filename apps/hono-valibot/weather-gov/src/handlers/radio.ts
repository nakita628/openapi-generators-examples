import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const radioHandler = new Hono()
  .get('/radio', sValidator('query', v.partial(v.object({ cursor: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/radio/:callSign', sValidator('param', v.object({ callSign: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/radio/:callSign/broadcast',
    sValidator('param', v.object({ callSign: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
