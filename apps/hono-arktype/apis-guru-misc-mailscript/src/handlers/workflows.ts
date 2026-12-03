import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddWorkflowRequestSchema, SetWorkflowRequestSchema } from '../components'

export const workflowsHandler = new Hono()
  .get('/workflows', (c) => { throw new Error('Not implemented') })
  .post('/workflows', sValidator('json', AddWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/workflows/set', sValidator('json', SetWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/workflows/:workflow',
    sValidator('param', type({ workflow: 'string' })),
    sValidator('json', AddWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/workflows/:workflow', sValidator('param', type({ workflow: 'string' })), (c) => { throw new Error('Not implemented') })
