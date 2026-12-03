import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const trainingsHandler = new Hono()
  .get('/trainings', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainings/:training_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ training_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trainings/:training_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ training_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
