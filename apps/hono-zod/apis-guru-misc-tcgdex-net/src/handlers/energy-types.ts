import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const energyTypesHandler = new Hono()
  .get('/energy-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/energy-types/:energy-type',
    sValidator('param', z.object({ 'energy-type': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
