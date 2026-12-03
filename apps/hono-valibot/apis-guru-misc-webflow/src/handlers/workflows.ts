import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostWorkflowsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/workflows', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/workflows/:workflowId',
    sValidator('param', v.object({ workflowId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    sValidator('param', v.object({ workflowId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchWorkflowIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromStartTime: v.string(),
          toStartTime: v.string(),
          nextToken: v.string(),
          order: v.string(),
          status: v.string(),
          maxResults: v.string(),
          sortBy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflowId/executions',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostWorkflowExecutionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', v.object({ executionId: v.string(), workflowId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', v.object({ executionId: v.string(), workflowId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', v.object({ executionId: v.string(), workflowId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', v.object({ executionId: v.string(), workflowId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchWorkflowExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
