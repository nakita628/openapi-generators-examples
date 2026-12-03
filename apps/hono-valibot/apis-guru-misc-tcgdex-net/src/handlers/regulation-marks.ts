import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const regulationMarksHandler = new Hono()
  .get('/regulation-marks', (c) => { throw new Error('Not implemented') })
  .get(
    '/regulation-marks/:regulation-mark',
    sValidator('param', v.object({ 'regulation-mark': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
