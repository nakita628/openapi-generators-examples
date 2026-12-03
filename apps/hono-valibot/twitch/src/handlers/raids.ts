import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const raidsHandler = new Hono()
  .post(
    '/raids',
    sValidator(
      'query',
      v.partial(v.object({ from_broadcaster_id: v.string(), to_broadcaster_id: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/raids', sValidator('query', v.object({ broadcaster_id: v.string() })), (c) => { throw new Error('Not implemented') })
