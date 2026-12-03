import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const energyTypesHandler = new Hono()
  .get('/energy-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/energy-types/:energy-type',
    tbValidator('param', Type.Object({ 'energy-type': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
