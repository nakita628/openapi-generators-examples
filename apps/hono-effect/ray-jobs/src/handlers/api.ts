import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { JobSubmitRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/jobs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/jobs',
    sValidator('json', Schema.toStandardSchemaV1(JobSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:submission_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:submission_id/stop',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs/tail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
