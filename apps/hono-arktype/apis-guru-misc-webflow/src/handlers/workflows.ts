import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EmptySchema,
  PatchWorkflowExecutionIdSchema,
  PatchWorkflowIdSchema,
  PostWorkflowExecutionsSchema,
  PostWorkflowsSchema,
} from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostWorkflowsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/workflows', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/workflows/:workflowId', sValidator('param', type({ workflowId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/workflows/:workflowId', sValidator('param', type({ workflowId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/workflows/:workflowId',
    sValidator('param', type({ workflowId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    sValidator('param', type({ workflowId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchWorkflowIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions',
    sValidator('param', type({ workflowId: 'string' })),
    sValidator(
      'query',
      type({
        'fromStartTime?': 'string',
        'toStartTime?': 'string',
        'nextToken?': 'string',
        'order?': 'string',
        'status?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflowId/executions',
    sValidator('param', type({ workflowId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostWorkflowExecutionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions',
    sValidator('param', type({ workflowId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', type({ executionId: 'string', workflowId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', type({ executionId: 'string', workflowId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', type({ executionId: 'string', workflowId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', type({ executionId: 'string', workflowId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchWorkflowExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
