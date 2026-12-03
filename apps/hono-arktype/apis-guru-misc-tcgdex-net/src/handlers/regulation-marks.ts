import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const regulationMarksHandler = new Hono()
  .get('/regulation-marks', (c) => { throw new Error('Not implemented') })
  .get(
    '/regulation-marks/:regulation-mark',
    sValidator('param', type({ 'regulation-mark': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
