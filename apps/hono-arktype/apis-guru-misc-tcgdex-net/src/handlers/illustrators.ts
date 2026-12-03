import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const illustratorsHandler = new Hono()
  .get('/illustrators', (c) => { throw new Error('Not implemented') })
  .get(
    '/illustrators/:illustrator',
    sValidator('param', type({ illustrator: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
