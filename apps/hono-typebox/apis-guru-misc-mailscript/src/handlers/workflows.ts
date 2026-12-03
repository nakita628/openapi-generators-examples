import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddWorkflowRequestSchema, SetWorkflowRequestSchema } from '../components'

export const workflowsHandler = new Hono()
  .get('/workflows', (c) => { throw new Error('Not implemented') })
  .post('/workflows', tbValidator('json', AddWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/workflows/set', tbValidator('json', SetWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/workflows/:workflow',
    tbValidator('param', Type.Object({ workflow: Type.String() })),
    tbValidator('json', AddWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow',
    tbValidator('param', Type.Object({ workflow: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
