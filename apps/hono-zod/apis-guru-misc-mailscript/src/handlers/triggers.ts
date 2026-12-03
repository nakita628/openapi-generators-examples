import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddTriggerRequestSchema } from '../components'

export const triggersHandler = new Hono()
  .get('/triggers', (c) => { throw new Error('Not implemented') })
  .post('/triggers', sValidator('json', AddTriggerRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/triggers/:trigger',
    sValidator('param', z.object({ trigger: z.string() })),
    sValidator('json', AddTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/triggers/:trigger', sValidator('param', z.object({ trigger: z.string() })), (c) => { throw new Error('Not implemented') })
