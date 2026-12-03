import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const illustratorsHandler = new Hono()
  .get('/illustrators', (c) => { throw new Error('Not implemented') })
  .get(
    '/illustrators/:illustrator',
    sValidator('param', z.object({ illustrator: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
