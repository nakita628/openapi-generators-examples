import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  EmptySchema,
  PatchTransistionExecutionIdSchema,
  PatchTransitionIdSchema,
  PostHeartbeatsSchema,
  PostTransitionExecutionSchema,
  PostTransitionsSchema,
} from '../components'

export const transitionsHandler = new Hono()
  .get(
    '/transitions',
    tbValidator(
      'query',
      Type.Object({
        transitionType: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostTransitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/transitions', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transitions/:transitionId',
    tbValidator('param', Type.Object({ transitionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transitions/:transitionId',
    tbValidator('param', Type.Object({ transitionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId',
    tbValidator('param', Type.Object({ transitionId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId',
    tbValidator('param', Type.Object({ transitionId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchTransitionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions',
    tbValidator('param', Type.Object({ transitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        executionId: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions',
    tbValidator('param', Type.Object({ transitionId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostTransitionExecutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions',
    tbValidator('param', Type.Object({ transitionId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions/:executionId',
    tbValidator('param', Type.Object({ transitionId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId',
    tbValidator('param', Type.Object({ transitionId: Type.String(), executionId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId/executions/:executionId',
    tbValidator('param', Type.Object({ transitionId: Type.String(), executionId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchTransistionExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    tbValidator('param', Type.Object({ transitionId: Type.String(), executionId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostHeartbeatsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    tbValidator('param', Type.Object({ transitionId: Type.String(), executionId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
