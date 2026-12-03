import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const raidsHandler = new Hono()
  .post(
    '/raids',
    sValidator(
      'query',
      z.object({
        from_broadcaster_id: z.string().exactOptional(),
        to_broadcaster_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/raids', sValidator('query', z.object({ broadcaster_id: z.string() })), (c) => { throw new Error('Not implemented') })
