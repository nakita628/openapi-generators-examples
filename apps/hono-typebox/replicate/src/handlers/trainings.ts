import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const trainingsHandler = new Hono()
  .get('/trainings', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainings/:training_id',
    tbValidator('param', Type.Object({ training_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trainings/:training_id/cancel',
    tbValidator('param', Type.Object({ training_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
