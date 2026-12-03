import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trainingsHandler = new Hono()
  .get('/trainings', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainings/:training_id',
    sValidator('param', z.object({ training_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trainings/:training_id/cancel',
    sValidator('param', z.object({ training_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
