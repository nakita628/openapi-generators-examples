import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const trainerTypesHandler = new Hono()
  .get('/trainer-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainer-types/:trainer-type',
    sValidator('param', v.object({ 'trainer-type': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
