import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const locationsHandler = new Hono()
  .get('/locations/metros', (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/metros/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
