import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExecuteRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/check/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/configuration-link/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/exposed/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/exposed/:exposed_app_action_id/execute/',
    sValidator('param', type({ exposed_app_action_id: type('string').and(/^[A-Z0-9]{26}$/) })),
    sValidator('json', ExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
