import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExecuteRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/check/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/configuration-link/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/exposed/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/exposed/:exposed_app_action_id/execute/',
    tbValidator(
      'param',
      Type.Object({ exposed_app_action_id: Type.String({ pattern: '^[A-Z0-9]{26}$' }) }),
    ),
    tbValidator('json', ExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
