import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddTriggerRequestSchema } from '../components'

export const triggersHandler = new Hono()
  .get('/triggers', (c) => { throw new Error('Not implemented') })
  .post('/triggers', sValidator('json', AddTriggerRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/triggers/:trigger',
    sValidator('param', type({ trigger: 'string' })),
    sValidator('json', AddTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/triggers/:trigger', sValidator('param', type({ trigger: 'string' })), (c) => { throw new Error('Not implemented') })
