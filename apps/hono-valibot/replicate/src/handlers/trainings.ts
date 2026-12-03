import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const trainingsHandler = new Hono()
  .get('/trainings', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainings/:training_id',
    sValidator('param', v.object({ training_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trainings/:training_id/cancel',
    sValidator('param', v.object({ training_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
