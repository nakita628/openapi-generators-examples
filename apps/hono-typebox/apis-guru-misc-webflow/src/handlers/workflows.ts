import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostWorkflowsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/workflows', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchWorkflowIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fromStartTime: Type.Optional(Type.String()),
        toStartTime: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflowId/executions',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostWorkflowExecutionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions/:executionId',
    tbValidator('param', Type.Object({ executionId: Type.String(), workflowId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId/executions/:executionId',
    tbValidator('param', Type.Object({ executionId: Type.String(), workflowId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions/:executionId',
    tbValidator('param', Type.Object({ executionId: Type.String(), workflowId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId/executions/:executionId',
    tbValidator('param', Type.Object({ executionId: Type.String(), workflowId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchWorkflowExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
