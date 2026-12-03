import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const publicHandler = new Hono()
  .get('/public/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/subscription',
    sValidator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        list_uuids: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
