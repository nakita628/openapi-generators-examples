import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddWorkflowRequestSchema, SetWorkflowRequestSchema } from '../components'

export const workflowsHandler = new Hono()
  .get('/workflows', (c) => { throw new Error('Not implemented') })
  .post('/workflows', sValidator('json', AddWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/workflows/set', sValidator('json', SetWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/workflows/:workflow',
    sValidator('param', v.object({ workflow: v.string() })),
    sValidator('json', AddWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow',
    sValidator('param', v.object({ workflow: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
