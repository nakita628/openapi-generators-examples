import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const trainerTypesHandler = new Hono()
  .get('/trainer-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainer-types/:trainer-type',
    sValidator('param', type({ 'trainer-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
