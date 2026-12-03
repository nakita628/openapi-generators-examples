import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const regulationMarksHandler = new Hono()
  .get('/regulation-marks', (c) => { throw new Error('Not implemented') })
  .get(
    '/regulation-marks/:regulation-mark',
    tbValidator('param', Type.Object({ 'regulation-mark': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
