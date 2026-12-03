import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const energyTypesHandler = new Hono()
  .get('/energy-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/energy-types/:energy-type',
    sValidator('param', type({ 'energy-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
