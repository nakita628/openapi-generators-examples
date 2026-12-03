import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddTriggerRequestSchema } from '../components'

export const triggersHandler = new Hono()
  .get('/triggers', (c) => { throw new Error('Not implemented') })
  .post('/triggers', tbValidator('json', AddTriggerRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/triggers/:trigger',
    tbValidator('param', Type.Object({ trigger: Type.String() })),
    tbValidator('json', AddTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/triggers/:trigger',
    tbValidator('param', Type.Object({ trigger: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
