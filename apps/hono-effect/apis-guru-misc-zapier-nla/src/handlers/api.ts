import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExecuteRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/check/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/configuration-link/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/exposed/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/exposed/:exposed_app_action_id/execute/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exposed_app_action_id: Schema.String.check(Schema.isPattern(/^[A-Z0-9]{26}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
