import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { JobCreateDtoSchema, QueueCommandDtoSchema, QueueNameSchema } from '../components'

export const jobsHandler = new Hono()
  .get('/jobs', (c) => { throw new Error('Not implemented') })
  .post('/jobs', sValidator('json', Schema.toStandardSchemaV1(JobCreateDtoSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/jobs/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: QueueNameSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(QueueCommandDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
