import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const trainingsHandler = new Hono()
  .get('/trainings', (c) => { throw new Error('Not implemented') })
  .get('/trainings/:training_id', sValidator('param', type({ training_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/trainings/:training_id/cancel',
    sValidator('param', type({ training_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
