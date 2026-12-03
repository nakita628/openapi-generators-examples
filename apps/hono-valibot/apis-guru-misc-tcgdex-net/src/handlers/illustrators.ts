import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const illustratorsHandler = new Hono()
  .get('/illustrators', (c) => { throw new Error('Not implemented') })
  .get(
    '/illustrators/:illustrator',
    sValidator('param', v.object({ illustrator: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
