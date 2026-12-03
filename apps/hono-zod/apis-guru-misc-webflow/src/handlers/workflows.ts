import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostWorkflowsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/workflows', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchWorkflowIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator(
      'query',
      z.object({
        fromStartTime: z.string().exactOptional(),
        toStartTime: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        status: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflowId/executions',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostWorkflowExecutionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', z.object({ executionId: z.string(), workflowId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', z.object({ executionId: z.string(), workflowId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', z.object({ executionId: z.string(), workflowId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId/executions/:executionId',
    sValidator('param', z.object({ executionId: z.string(), workflowId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchWorkflowExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
