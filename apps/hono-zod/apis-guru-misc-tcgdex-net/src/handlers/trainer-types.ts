import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trainerTypesHandler = new Hono()
  .get('/trainer-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainer-types/:trainer-type',
    sValidator('param', z.object({ 'trainer-type': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
