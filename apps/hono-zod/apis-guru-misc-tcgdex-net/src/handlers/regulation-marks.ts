import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const regulationMarksHandler = new Hono()
  .get('/regulation-marks', (c) => { throw new Error('Not implemented') })
  .get(
    '/regulation-marks/:regulation-mark',
    sValidator('param', z.object({ 'regulation-mark': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
