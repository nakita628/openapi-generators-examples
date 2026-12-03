import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const energyTypesHandler = new Hono()
  .get('/energy-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/energy-types/:energy-type',
    sValidator('param', v.object({ 'energy-type': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
