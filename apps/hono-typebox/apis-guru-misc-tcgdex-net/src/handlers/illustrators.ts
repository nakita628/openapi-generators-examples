import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const illustratorsHandler = new Hono()
  .get('/illustrators', (c) => { throw new Error('Not implemented') })
  .get(
    '/illustrators/:illustrator',
    tbValidator('param', Type.Object({ illustrator: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
